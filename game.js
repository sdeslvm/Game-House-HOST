var _STRINGS = {
	Ad: {
	  Mobile: {
		Preroll: {
		  ReadyIn: "The game is ready in ",
		  Loading: "Your game is loading...",
		  Close: "Close"
		},
		Header: {
		  ReadyIn: "The game is ready in ",
		  Loading: "Your game is loading...",
		  Close: "Close"
		},
		End: {
		  ReadyIn: "Advertisement ends in ",
		  Loading: "Please wait ...",
		  Close: "Close"
		}
	  }
	},
	Splash: {
	  Loading: "Loading",
	  LogoLine1: "Some text here",
	  LogoLine2: "powered by MarketJS",
	  LogoLine3: "none",
	  TapToStart: "TAP TO START"
	},
	Game: {
	  BombPrefix: "BOMB COUNT",
	  BombSeparator: "/",
	  Level: "LEVEL",
	  Score: "SCORE",
	  Settings: "SETTINGS",
	  LevelSelect: "LEVEL SELECT"
	},
	Result: {
	  Success: "SUCCESS!",
	  Failed: "FAILED!",
	  Excellent: "Excellent Work!",
	  LessAttack: "You didn't completely kill the troops",
	  LessDestroy: "You didn't completely destroy the bridge",
	  RetryMessage: "Try this level again?",
	  FailAttack: "You didn't kill even a troop",
	  FailDestroy: "You didn't destroy the bridge"
	},
	Tutorial: {
	  Title: ["Plant Bombs", "Blow Up", "Get Stars"],
	  Desktop: ["Plant bombs anywhere on the bridge", "Wait for enemy troops to cross then blow up all the bombs", "Blow up 100% of the bridge and eliminate all troops to score 3 stars"],
	  Mobile: ["Plant bombs anywhere on the bridge", "Wait for enemy troops to cross then blow up all the bombs", "Blow up 100% of the bridge and eliminate all troops to score 3 stars"]
	}
  };
  var _SETTINGS = {
	API: {
	  Enabled: !0,
	  Log: {
		Events: {
		  InitializeGame: !0,
		  EndGame: !0,
		  Level: {
			Begin: !0,
			End: !0,
			Win: !0,
			Lose: !0,
			Draw: !0
		  }
		}
	  }
	},
	Ad: {
	  Mobile: {
		Preroll: {
		  Enabled: !0,
		  Duration: 5,
		  Width: 300,
		  Height: 250,
		  Rotation: {
			Enabled: !1,
			Weight: {
			  MobileAdInGamePreroll: 40,
			  MobileAdInGamePreroll2: 40,
			  MobileAdInGamePreroll3: 20
			}
		  }
		},
		Header: {
		  Enabled: !1,
		  Duration: 5,
		  Width: 320,
		  Height: 50,
		  Rotation: {
			Enabled: !1,
			Weight: {
			  MobileAdInGameHeader: 40,
			  MobileAdInGameHeader2: 40,
			  MobileAdInGameHeader3: 20
			}
		  }
		},
		Footer: {
		  Enabled: !1,
		  Duration: 5,
		  Width: 320,
		  Height: 50,
		  Rotation: {
			Enabled: !1,
			Weight: {
			  MobileAdInGameFooter: 40,
			  MobileAdInGameFooter2: 40,
			  MobileAdInGameFooter3: 20
			}
		  }
		},
		End: {
		  Enabled: !1,
		  Duration: 1,
		  Width: 300,
		  Height: 250,
		  Rotation: {
			Enabled: !1,
			Weight: {
			  MobileAdInGameEnd: 40,
			  MobileAdInGameEnd2: 40,
			  MobileAdInGameEnd3: 20
			}
		  }
		}
	  }
	},
	Language: {
	  Default: "en"
	},
	DeveloperBranding: {
	  Splash: {
		Enabled: !1
	  },
	  Logo: {
		Enabled: !0,
		Link: "http://marketjs.com",
		LinkEnabled: !1,
		NewWindow: !0,
		Width: 166,
		Height: 61
	  }
	},
	Branding: {
	  Splash: {
		Enabled: !1
	  },
	  Logo: {
		Enabled: !1,
		Link: "http://google.com",
		LinkEnabled: !0,
		NewWindow: !0,
		Width: 280,
		Height: 34
	  }
	},
	MoreGames: {
	  Enabled: !1,
	  Link: "http://www.marketjs.com/game/links/mobile",
	  NewWindow: !0
	},
	Gamecenter: {
	  Enabled: !0
	}
  };
  var MobileAdInGamePreroll = {
	ad_duration: _SETTINGS.Ad.Mobile.Preroll.Duration,
	ad_width: _SETTINGS.Ad.Mobile.Preroll.Width,
	ad_height: _SETTINGS.Ad.Mobile.Preroll.Height,
	ready_in: _STRINGS.Ad.Mobile.Preroll.ReadyIn,
	loading: _STRINGS.Ad.Mobile.Preroll.Loading,
	close: _STRINGS.Ad.Mobile.Preroll.Close + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;",
	Initialize: function () {
	  if (_SETTINGS.Ad.Mobile.Preroll.Rotation.Enabled) {
		var b = _SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,
		  c = b.MobileAdInGamePreroll,
		  d = c + b.MobileAdInGamePreroll2,
		  b = d + b.MobileAdInGamePreroll3,
		  e = Math.floor(100 * Math.random());
		console.log("seed: ", e);
		e <= c ? this.selectedOverlayName = "MobileAdInGamePreroll" : e <= d ? this.selectedOverlayName = "MobileAdInGamePreroll2" : e <= b && (this.selectedOverlayName = "MobileAdInGamePreroll3");
		console.log("Ad rotating preroll enabled");
	  } else this.selectedOverlayName = "MobileAdInGamePreroll", console.log("Ad rotating preroll disabled");
	  console.log("selected:", this.selectedOverlayName);
	  this.overlay = $("#" + this.selectedOverlayName);
	  this.box = $("#" + this.selectedOverlayName + "-Box");
	  this.game = $("#game");
	  this.boxContents = {
		footer: $("#" + this.selectedOverlayName + "-Box-Footer"),
		header: $("#" + this.selectedOverlayName + "-Box-Header"),
		close: $("#" + this.selectedOverlayName + "-Box-Close"),
		body: $("#" + this.selectedOverlayName + "-Box-Body")
	  };
	  this.box.width(this.ad_width);
	  this.box.height(this.ad_height);
	  this.box.css("left", (this.overlay.width() - this.box.width()) / 2);
	  this.box.css("top", (this.overlay.height() - this.box.height() - this.boxContents.header.height() - this.boxContents.footer.height()) / 2);
	  this.overlay.show(this.Timer(this.ad_duration));
	},
	Timer: function (b) {
	  var c = b,
		d = setInterval(function () {
		  MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in + c + "...");
		  MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
		  c--;
		  0 > c && (clearInterval(d), MobileAdInGamePreroll.boxContents.close.css("left", MobileAdInGamePreroll.boxContents.body.width() - 23), MobileAdInGamePreroll.boxContents.close.show(), MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close), MobileAdInGamePreroll.boxContents.footer.text(""));
		}, 1E3);
	},
	Close: function () {
	  this.boxContents.close.hide();
	  this.overlay.hide();
	}
  };
  var MobileAdInGameHeader = {
	ad_duration: _SETTINGS.Ad.Mobile.Header.Duration,
	ad_width: _SETTINGS.Ad.Mobile.Header.Width,
	ad_height: _SETTINGS.Ad.Mobile.Header.Height,
	Initialize: function () {
	  if (_SETTINGS.Ad.Mobile.Header.Rotation.Enabled) {
		var b = _SETTINGS.Ad.Mobile.Header.Rotation.Weight,
		  c = b.MobileAdInGameHeader,
		  d = c + b.MobileAdInGameHeader2,
		  b = d + b.MobileAdInGameHeader3,
		  e = Math.floor(100 * Math.random());
		console.log("seed: ", e);
		e <= c ? this.selectedOverlayName = "MobileAdInGameHeader" : e <= d ? this.selectedOverlayName = "MobileAdInGameHeader2" : e <= b && (this.selectedOverlayName = "MobileAdInGameHeader3");
		console.log("Ad rotating header enabled");
	  } else this.selectedOverlayName = "MobileAdInGameHeader", console.log("Ad rotating header disabled");
	  this.div = $("#" + this.selectedOverlayName);
	  this.game = $("#game");
	  this.div.width(this.ad_width);
	  this.div.height(this.ad_height);
	  this.div.css("left", this.game.position().left + (this.game.width() - this.div.width()) / 2);
	  this.div.css("top", 0);
	  this.div.show(this.Timer(this.ad_duration));
	},
	Timer: function (b) {
	  var c = setInterval(function () {
		b--;
		0 > b && (MobileAdInGameHeader.div.hide(), clearInterval(c));
	  }, 1E3);
	}
  };
  var MobileAdInGameFooter = {
	ad_duration: _SETTINGS.Ad.Mobile.Footer.Duration,
	ad_width: _SETTINGS.Ad.Mobile.Footer.Width,
	ad_height: _SETTINGS.Ad.Mobile.Footer.Height,
	Initialize: function () {
	  if (_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled) {
		var b = _SETTINGS.Ad.Mobile.Footer.Rotation.Weight,
		  c = b.MobileAdInGameFooter,
		  d = c + b.MobileAdInGameFooter2,
		  b = d + b.MobileAdInGameFooter3,
		  e = Math.floor(100 * Math.random());
		console.log("seed: ", e);
		e <= c ? this.selectedOverlayName = "MobileAdInGameFooter" : e <= d ? this.selectedOverlayName = "MobileAdInGameFooter2" : e <= b && (this.selectedOverlayName = "MobileAdInGameFooter3");
		console.log("Ad rotating footer enabled");
	  } else this.selectedOverlayName = "MobileAdInGameFooter", console.log("Ad rotating footer disabled");
	  this.div = $("#" + this.selectedOverlayName);
	  this.game = $("#game");
	  this.div.width(this.ad_width);
	  this.div.height(this.ad_height);
	  this.div.css("left", this.game.position().left + (this.game.width() - this.div.width()) / 2);
	  this.div.css("top", this.game.height() - this.div.height() - 5);
	  this.div.show(this.Timer(this.ad_duration));
	},
	Timer: function (b) {
	  var c = setInterval(function () {
		b--;
		0 > b && (MobileAdInGameFooter.div.hide(), clearInterval(c));
	  }, 1E3);
	}
  };
  var MobileAdInGameEnd = {
	ad_duration: _SETTINGS.Ad.Mobile.End.Duration,
	ad_width: _SETTINGS.Ad.Mobile.End.Width,
	ad_height: _SETTINGS.Ad.Mobile.End.Height,
	ready_in: _STRINGS.Ad.Mobile.End.ReadyIn,
	loading: _STRINGS.Ad.Mobile.End.Loading,
	close: _STRINGS.Ad.Mobile.End.Close + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;",
	Initialize: function () {
	  if (_SETTINGS.Ad.Mobile.End.Rotation.Enabled) {
		var b = _SETTINGS.Ad.Mobile.End.Rotation.Weight,
		  c = b.MobileAdInGameEnd,
		  d = c + b.MobileAdInGameEnd2,
		  b = d + b.MobileAdInGameEnd3,
		  e = Math.floor(100 * Math.random());
		console.log("seed: ", e);
		e <= c ? this.selectedOverlayName = "MobileAdInGameEnd" : e <= d ? this.selectedOverlayName = "MobileAdInGameEnd2" : e <= b && (this.selectedOverlayName = "MobileAdInGameEnd3");
		console.log("Ad rotating end enabled");
	  } else this.selectedOverlayName = "MobileAdInGameEnd", console.log("Ad rotating end disabled");
	  console.log("selected:", this.selectedOverlayName);
	  this.overlay = $("#" + this.selectedOverlayName);
	  this.box = $("#" + this.selectedOverlayName + "-Box");
	  this.game = $("#game");
	  this.boxContents = {
		footer: $("#" + this.selectedOverlayName + "-Box-Footer"),
		header: $("#" + this.selectedOverlayName + "-Box-Header"),
		close: $("#" + this.selectedOverlayName + "-Box-Close"),
		body: $("#" + this.selectedOverlayName + "-Box-Body")
	  };
	  this.box.width(this.ad_width);
	  this.box.height(this.ad_height);
	  this.box.css("left", (this.overlay.width() - this.box.width()) / 2);
	  this.box.css("top", (this.overlay.height() - this.box.height() - this.boxContents.header.height() - this.boxContents.footer.height()) / 2);
	  this.overlay.show(this.Timer(this.ad_duration));
	},
	Timer: function (b) {
	  var c = b,
		d = setInterval(function () {
		  MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in + c + "...");
		  MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
		  c--;
		  0 > c && (clearInterval(d), MobileAdInGameEnd.boxContents.close.css("left", MobileAdInGameEnd.boxContents.body.width() - 23), MobileAdInGameEnd.boxContents.close.show(), MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close), MobileAdInGameEnd.boxContents.footer.text(""));
		}, 1E3);
	},
	Close: function () {
	  this.boxContents.close.hide();
	  this.overlay.hide();
	}
  };
  !function (b, c) {
	"object" == typeof module && "object" == typeof module.exports ? module.exports = b.document ? c(b, !0) : function (b) {
	  if (!b.document) throw Error("jQuery requires a window with a document");
	  return c(b);
	} : c(b);
  }("undefined" != typeof window ? window : this, function (b, c) {
	function d(b, c) {
	  c = c || Z;
	  var d = c.createElement("script");
	  d.text = b;
	  c.head.appendChild(d).parentNode.removeChild(d);
	}
	function e(b) {
	  var c = !!b && "length" in b && b.length,
		d = q.type(b);
	  return "function" !== d && !q.isWindow(b) && ("array" === d || 0 === c || "number" == typeof c && 0 < c && c - 1 in b);
	}
	function f(b, c) {
	  return b.nodeName && b.nodeName.toLowerCase() === c.toLowerCase();
	}
	function j(b, c, d) {
	  return q.isFunction(c) ? q.grep(b, function (b, ea) {
		return !!c.call(b, ea, b) !== d;
	  }) : c.nodeType ? q.grep(b, function (b) {
		return b === c !== d;
	  }) : "string" != typeof c ? q.grep(b, function (b) {
		return -1 < La.call(c, b) !== d;
	  }) : Ic.test(c) ? q.filter(c, b, d) : (c = q.filter(c, b), q.grep(b, function (b) {
		return -1 < La.call(c, b) !== d && 1 === b.nodeType;
	  }));
	}
	function n(b, c) {
	  for (; (b = b[c]) && 1 !== b.nodeType;);
	  return b;
	}
	function m(b) {
	  return b;
	}
	function g(b) {
	  throw b;
	}
	function s(b, c, d, g) {
	  var l;
	  try {
		b && q.isFunction(l = b.promise) ? l.call(b).done(c).fail(d) : b && q.isFunction(l = b.then) ? l.call(b, c, d) : c.apply(void 0, [b].slice(g));
	  } catch (r) {
		d.apply(void 0, [r]);
	  }
	}
	function A() {
	  Z.removeEventListener("DOMContentLoaded", A);
	  b.removeEventListener("load", A);
	  q.ready();
	}
	function B() {
	  this.expando = q.expando + B.uid++;
	}
	function C(b, c, d) {
	  var g;
	  if (void 0 === d && 1 === b.nodeType) if (g = "data-" + c.replace(Jc, "-$&").toLowerCase(), d = b.getAttribute(g), "string" == typeof d) {
		try {
		  d = "true" === d || "false" !== d && ("null" === d ? null : d === +d + "" ? +d : Kc.test(d) ? JSON.parse(d) : d);
		} catch (l) {}
		ra.set(b, c, d);
	  } else d = void 0;
	  return d;
	}
	function D(b, c, d, g) {
	  var l,
		r = 1,
		e = 20,
		f = g ? function () {
		  return g.cur();
		} : function () {
		  return q.css(b, c, "");
		},
		p = f(),
		t = d && d[3] || (q.cssNumber[c] ? "" : "px"),
		j = (q.cssNumber[c] || "px" !== t && +p) && ob.exec(q.css(b, c));
	  if (j && j[3] !== t) {
		t = t || j[3];
		d = d || [];
		j = +p || 1;
		do r = r || ".5", j /= r, q.style(b, c, j + t); while (r !== (r = f() / p) && 1 !== r && --e);
	  }
	  return d && (j = +j || +p || 0, l = d[1] ? j + (d[1] + 1) * d[2] : +d[2], g && (g.unit = t, g.start = j, g.end = l)), l;
	}
	function F(b, c) {
	  for (var d, g, l = [], r = 0, e = b.length; r < e; r++) if (g = b[r], g.style) if (d = g.style.display, c) {
		if ("none" === d && (l[r] = U.get(g, "display") || null, l[r] || (g.style.display = "")), "" === g.style.display && Cb(g)) {
		  d = l;
		  var f = r,
			p,
			j = void 0;
		  p = g.ownerDocument;
		  var t = g.nodeName;
		  p = (g = $b[t]) ? g : (j = p.body.appendChild(p.createElement(t)), g = q.css(j, "display"), j.parentNode.removeChild(j), "none" === g && (g = "block"), $b[t] = g, g);
		  d[f] = p;
		}
	  } else "none" !== d && (l[r] = "none", U.set(g, "display", d));
	  for (r = 0; r < e; r++) null != l[r] && (b[r].style.display = l[r]);
	  return b;
	}
	function G(b, c) {
	  var d;
	  return d = "undefined" != typeof b.getElementsByTagName ? b.getElementsByTagName(c || "*") : "undefined" != typeof b.querySelectorAll ? b.querySelectorAll(c || "*") : [], void 0 === c || c && f(b, c) ? q.merge([b], d) : d;
	}
	function u(b, c) {
	  for (var d = 0, g = b.length; d < g; d++) U.set(b[d], "globalEval", !c || U.get(c[d], "globalEval"));
	}
	function H(b, c, d, g, l) {
	  for (var r, e, f, p, j = c.createDocumentFragment(), t = [], m = 0, O = b.length; m < O; m++) if (r = b[m], r || 0 === r) if ("object" === q.type(r)) q.merge(t, r.nodeType ? [r] : r);else if (Lc.test(r)) {
		e = e || j.appendChild(c.createElement("div"));
		f = (ac.exec(r) || ["", ""])[1].toLowerCase();
		f = ua[f] || ua._default;
		e.innerHTML = f[1] + q.htmlPrefilter(r) + f[2];
		for (f = f[0]; f--;) e = e.lastChild;
		q.merge(t, e.childNodes);
		e = j.firstChild;
		e.textContent = "";
	  } else t.push(c.createTextNode(r));
	  j.textContent = "";
	  for (m = 0; r = t[m++];) if (g && -1 < q.inArray(r, g)) l && l.push(r);else if (p = q.contains(r.ownerDocument, r), e = G(j.appendChild(r), "script"), p && u(e), d) for (f = 0; r = e[f++];) bc.test(r.type || "") && d.push(r);
	  return j;
	}
	function M() {
	  return !0;
	}
	function N() {
	  return !1;
	}
	function P() {
	  try {
		return Z.activeElement;
	  } catch (b) {}
	}
	function S(b, c, d, g, l, r) {
	  var e, f;
	  if ("object" == typeof c) {
		"string" != typeof d && (g = g || d, d = void 0);
		for (f in c) S(b, f, d, g, c[f], r);
		return b;
	  }
	  if (null == g && null == l ? (l = d, g = d = void 0) : null == l && ("string" == typeof d ? (l = g, g = void 0) : (l = g, g = d, d = void 0)), !1 === l) l = N;else if (!l) return b;
	  return 1 === r && (e = l, l = function (b) {
		return q().off(b), e.apply(this, arguments);
	  }, l.guid = e.guid || (e.guid = q.guid++)), b.each(function () {
		q.event.add(this, c, l, g, d);
	  });
	}
	function K(b, c) {
	  return f(b, "table") && f(11 !== c.nodeType ? c : c.firstChild, "tr") ? q(">tbody", b)[0] || b : b;
	}
	function ha(b) {
	  return b.type = (null !== b.getAttribute("type")) + "/" + b.type, b;
	}
	function Q(b) {
	  var c = Mc.exec(b.type);
	  return c ? b.type = c[1] : b.removeAttribute("type"), b;
	}
	function R(b, c) {
	  var d, g, l, r, e, f;
	  if (1 === c.nodeType) {
		if (U.hasData(b) && (d = U.access(b), g = U.set(c, d), f = d.events)) for (l in delete g.handle, g.events = {}, f) {
		  d = 0;
		  for (g = f[l].length; d < g; d++) q.event.add(c, l, f[l][d]);
		}
		ra.hasData(b) && (r = ra.access(b), e = q.extend({}, r), ra.set(c, e));
	  }
	}
	function ca(b, c, g, l) {
	  c = cb.apply([], c);
	  var r,
		e,
		f,
		p,
		j = 0,
		t = b.length,
		m = t - 1,
		O = c[0],
		s = q.isFunction(O);
	  if (s || 1 < t && "string" == typeof O && !fa.checkClone && Nc.test(O)) return b.each(function (d) {
		var r = b.eq(d);
		s && (c[0] = O.call(this, d, r.html()));
		ca(r, c, g, l);
	  });
	  if (t && (r = H(c, b[0].ownerDocument, !1, b, l), e = r.firstChild, 1 === r.childNodes.length && (r = e), e || l)) {
		e = q.map(G(r, "script"), ha);
		for (f = e.length; j < t; j++) p = r, j !== m && (p = q.clone(p, !0, !0), f && q.merge(e, G(p, "script"))), g.call(b[j], p, j);
		if (f) {
		  r = e[e.length - 1].ownerDocument;
		  q.map(e, Q);
		  for (j = 0; j < f; j++) p = e[j], bc.test(p.type || "") && !U.access(p, "globalEval") && q.contains(r, p) && (p.src ? q._evalUrl && q._evalUrl(p.src) : d(p.textContent.replace(Pc, ""), r));
		}
	  }
	  return b;
	}
	function W(b, c, d) {
	  for (var g = c ? q.filter(c, b) : b, l = 0; null != (c = g[l]); l++) d || 1 !== c.nodeType || q.cleanData(G(c)), c.parentNode && (d && q.contains(c.ownerDocument, c) && u(G(c, "script")), c.parentNode.removeChild(c));
	  return b;
	}
	function t(b, c, d) {
	  var g,
		l,
		r,
		e,
		f = b.style;
	  return d = d || Db(b), d && (e = d.getPropertyValue(c) || d[c], "" !== e || q.contains(b.ownerDocument, b) || (e = q.style(b, c)), !fa.pixelMarginRight() && Sb.test(e) && cc.test(c) && (g = f.width, l = f.minWidth, r = f.maxWidth, f.minWidth = f.maxWidth = f.width = e, e = d.width, f.width = g, f.minWidth = l, f.maxWidth = r)), void 0 !== e ? e + "" : e;
	}
	function z(b, c) {
	  return {
		get: function () {
		  return b() ? void delete this.get : (this.get = c).apply(this, arguments);
		}
	  };
	}
	function I(b) {
	  var c = q.cssProps[b];
	  if (!c) {
		var c = q.cssProps,
		  d;
		a: if (d = b, !(d in dc)) {
		  for (var g = d[0].toUpperCase() + d.slice(1), l = ec.length; l--;) if (d = ec[l] + g, d in dc) break a;
		  d = void 0;
		}
		c = c[b] = d || b;
	  }
	  return c;
	}
	function E(b, c, d) {
	  return (b = ob.exec(c)) ? Math.max(0, b[2] - (d || 0)) + (b[3] || "px") : c;
	}
	function J(b, c, d, g, l) {
	  var r = 0;
	  for (c = d === (g ? "border" : "content") ? 4 : "width" === c ? 1 : 0; 4 > c; c += 2) "margin" === d && (r += q.css(b, d + Ua[c], !0, l)), g ? ("content" === d && (r -= q.css(b, "padding" + Ua[c], !0, l)), "margin" !== d && (r -= q.css(b, "border" + Ua[c] + "Width", !0, l))) : (r += q.css(b, "padding" + Ua[c], !0, l), "padding" !== d && (r += q.css(b, "border" + Ua[c] + "Width", !0, l)));
	  return r;
	}
	function ba(b, c, d) {
	  var g,
		l = Db(b),
		r = t(b, c, l),
		e = "border-box" === q.css(b, "boxSizing", !1, l);
	  return Sb.test(r) ? r : (g = e && (fa.boxSizingReliable() || r === b.style[c]), "auto" === r && (r = b["offset" + c[0].toUpperCase() + c.slice(1)]), r = parseFloat(r) || 0, r + J(b, c, d || (e ? "border" : "content"), g, l) + "px");
	}
	function T(b, c, d, g, l) {
	  return new T.prototype.init(b, c, d, g, l);
	}
	function l() {
	  Eb && (!1 === Z.hidden && b.requestAnimationFrame ? b.requestAnimationFrame(l) : b.setTimeout(l, q.fx.interval), q.fx.tick());
	}
	function p() {
	  return b.setTimeout(function () {
		db = void 0;
	  }), db = q.now();
	}
	function L(b, c) {
	  var d,
		g = 0,
		l = {
		  height: b
		};
	  for (c = c ? 1 : 0; 4 > g; g += 2 - c) d = Ua[g], l["margin" + d] = l["padding" + d] = b;
	  return c && (l.opacity = l.width = b), l;
	}
	function r(b, c, d) {
	  for (var g, l = (O.tweeners[c] || []).concat(O.tweeners["*"]), r = 0, e = l.length; r < e; r++) if (g = l[r].call(d, c, b)) return g;
	}
	function O(b, c, d) {
	  var g,
		l,
		e = 0,
		f = O.prefilters.length,
		j = q.Deferred().always(function () {
		  delete t.elem;
		}),
		t = function () {
		  if (l) return !1;
		  for (var c = db || p(), c = Math.max(0, m.startTime + m.duration - c), d = 1 - (c / m.duration || 0), g = 0, r = m.tweens.length; g < r; g++) m.tweens[g].run(d);
		  return j.notifyWith(b, [m, d, c]), 1 > d && r ? c : (r || j.notifyWith(b, [m, 1, 0]), j.resolveWith(b, [m]), !1);
		},
		m = j.promise({
		  elem: b,
		  props: q.extend({}, c),
		  opts: q.extend(!0, {
			specialEasing: {},
			easing: q.easing._default
		  }, d),
		  originalProperties: c,
		  originalOptions: d,
		  startTime: db || p(),
		  duration: d.duration,
		  tweens: [],
		  createTween: function (c, d) {
			var g = q.Tween(b, m.opts, c, d, m.opts.specialEasing[c] || m.opts.easing);
			return m.tweens.push(g), g;
		  },
		  stop: function (c) {
			var d = 0,
			  g = c ? m.tweens.length : 0;
			if (l) return this;
			for (l = !0; d < g; d++) m.tweens[d].run(1);
			return c ? (j.notifyWith(b, [m, 1, 0]), j.resolveWith(b, [m, c])) : j.rejectWith(b, [m, c]), this;
		  }
		});
	  c = m.props;
	  d = m.opts.specialEasing;
	  var s, z, E, X;
	  for (g in c) if (s = q.camelCase(g), z = d[s], E = c[g], Array.isArray(E) && (z = E[1], E = c[g] = E[0]), g !== s && (c[s] = E, delete c[g]), X = q.cssHooks[s], X && "expand" in X) for (g in E = X.expand(E), delete c[s], E) g in c || (c[g] = E[g], d[g] = z);else d[s] = z;
	  for (; e < f; e++) if (g = O.prefilters[e].call(m, b, c, m.opts)) return q.isFunction(g.stop) && (q._queueHooks(m.elem, m.opts.queue).stop = q.proxy(g.stop, g)), g;
	  return q.map(c, r, m), q.isFunction(m.opts.start) && m.opts.start.call(b, m), m.progress(m.opts.progress).done(m.opts.done, m.opts.complete).fail(m.opts.fail).always(m.opts.always), q.fx.timer(q.extend(t, {
		elem: b,
		anim: m,
		queue: m.opts.queue
	  })), m;
	}
	function X(b) {
	  return (b.match(va) || []).join(" ");
	}
	function ia(b) {
	  return b.getAttribute && b.getAttribute("class") || "";
	}
	function ja(b, c, d, g) {
	  var l;
	  if (Array.isArray(c)) q.each(c, function (c, l) {
		d || Qc.test(b) ? g(b, l) : ja(b + "[" + ("object" == typeof l && null != l ? c : "") + "]", l, d, g);
	  });else if (d || "object" !== q.type(c)) g(b, c);else for (l in c) ja(b + "[" + l + "]", c[l], d, g);
	}
	function ma(b) {
	  return function (c, d) {
		"string" != typeof c && (d = c, c = "*");
		var g,
		  l = 0,
		  r = c.toLowerCase().match(va) || [];
		if (q.isFunction(d)) for (; g = r[l++];) "+" === g[0] ? (g = g.slice(1) || "*", (b[g] = b[g] || []).unshift(d)) : (b[g] = b[g] || []).push(d);
	  };
	}
	function sa(b, c, d, g) {
	  function l(f) {
		var p;
		return r[f] = !0, q.each(b[f] || [], function (b, ea) {
		  var f = ea(c, d, g);
		  return "string" != typeof f || e || r[f] ? e ? !(p = f) : void 0 : (c.dataTypes.unshift(f), l(f), !1);
		}), p;
	  }
	  var r = {},
		e = b === Tb;
	  return l(c.dataTypes[0]) || !r["*"] && l("*");
	}
	function pa(b, c) {
	  var d,
		g,
		l = q.ajaxSettings.flatOptions || {};
	  for (d in c) void 0 !== c[d] && ((l[d] ? b : g || (g = {}))[d] = c[d]);
	  return g && q.extend(!0, b, g), b;
	}
	var wa = [],
	  Z = b.document,
	  Fb = Object.getPrototypeOf,
	  Aa = wa.slice,
	  cb = wa.concat,
	  eb = wa.push,
	  La = wa.indexOf,
	  Ma = {},
	  fb = Ma.toString,
	  Na = Ma.hasOwnProperty,
	  pb = Na.toString,
	  qb = pb.call(Object),
	  fa = {},
	  q = function (b, c) {
		return new q.fn.init(b, c);
	  },
	  rb = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
	  Gb = /^-ms-/,
	  Hb = /-([a-z])/g,
	  sb = function (b, c) {
		return c.toUpperCase();
	  };
	q.fn = q.prototype = {
	  jquery: "3.2.1",
	  constructor: q,
	  length: 0,
	  toArray: function () {
		return Aa.call(this);
	  },
	  get: function (b) {
		return null == b ? Aa.call(this) : 0 > b ? this[b + this.length] : this[b];
	  },
	  pushStack: function (b) {
		b = q.merge(this.constructor(), b);
		return b.prevObject = this, b;
	  },
	  each: function (b) {
		return q.each(this, b);
	  },
	  map: function (b) {
		return this.pushStack(q.map(this, function (c, d) {
		  return b.call(c, d, c);
		}));
	  },
	  slice: function () {
		return this.pushStack(Aa.apply(this, arguments));
	  },
	  first: function () {
		return this.eq(0);
	  },
	  last: function () {
		return this.eq(-1);
	  },
	  eq: function (b) {
		var c = this.length;
		b = +b + (0 > b ? c : 0);
		return this.pushStack(0 <= b && b < c ? [this[b]] : []);
	  },
	  end: function () {
		return this.prevObject || this.constructor();
	  },
	  push: eb,
	  sort: wa.sort,
	  splice: wa.splice
	};
	q.extend = q.fn.extend = function () {
	  var b,
		c,
		d,
		g,
		l,
		r,
		e = arguments[0] || {},
		f = 1,
		p = arguments.length,
		j = !1;
	  "boolean" == typeof e && (j = e, e = arguments[f] || {}, f++);
	  "object" == typeof e || q.isFunction(e) || (e = {});
	  for (f === p && (e = this, f--); f < p; f++) if (null != (b = arguments[f])) for (c in b) d = e[c], g = b[c], e !== g && (j && g && (q.isPlainObject(g) || (l = Array.isArray(g))) ? (l ? (l = !1, r = d && Array.isArray(d) ? d : []) : r = d && q.isPlainObject(d) ? d : {}, e[c] = q.extend(j, r, g)) : void 0 !== g && (e[c] = g));
	  return e;
	};
	q.extend({
	  expando: "jQuery" + ("3.2.1" + Math.random()).replace(/\D/g, ""),
	  isReady: !0,
	  error: function (b) {
		throw Error(b);
	  },
	  noop: function () {},
	  isFunction: function (b) {
		return "function" === q.type(b);
	  },
	  isWindow: function (b) {
		return null != b && b === b.window;
	  },
	  isNumeric: function (b) {
		var c = q.type(b);
		return ("number" === c || "string" === c) && !isNaN(b - parseFloat(b));
	  },
	  isPlainObject: function (b) {
		var c, d;
		return !(!b || "[object Object]" !== fb.call(b)) && (!(c = Fb(b)) || (d = Na.call(c, "constructor") && c.constructor, "function" == typeof d && pb.call(d) === qb));
	  },
	  isEmptyObject: function (b) {
		for (var c in b) return !1;
		return !0;
	  },
	  type: function (b) {
		return null == b ? b + "" : "object" == typeof b || "function" == typeof b ? Ma[fb.call(b)] || "object" : typeof b;
	  },
	  globalEval: function (b) {
		d(b);
	  },
	  camelCase: function (b) {
		return b.replace(Gb, "ms-").replace(Hb, sb);
	  },
	  each: function (b, c) {
		var d,
		  g = 0;
		if (e(b)) for (d = b.length; g < d && !1 !== c.call(b[g], g, b[g]); g++);else for (g in b) if (!1 === c.call(b[g], g, b[g])) break;
		return b;
	  },
	  trim: function (b) {
		return null == b ? "" : (b + "").replace(rb, "");
	  },
	  makeArray: function (b, c) {
		var d = c || [];
		return null != b && (e(Object(b)) ? q.merge(d, "string" == typeof b ? [b] : b) : eb.call(d, b)), d;
	  },
	  inArray: function (b, c, d) {
		return null == c ? -1 : La.call(c, b, d);
	  },
	  merge: function (b, c) {
		for (var d = +c.length, g = 0, l = b.length; g < d; g++) b[l++] = c[g];
		return b.length = l, b;
	  },
	  grep: function (b, c, d) {
		for (var g = [], l = 0, r = b.length, e = !d; l < r; l++) d = !c(b[l], l), d !== e && g.push(b[l]);
		return g;
	  },
	  map: function (b, c, d) {
		var g,
		  l,
		  r = 0,
		  f = [];
		if (e(b)) for (g = b.length; r < g; r++) l = c(b[r], r, d), null != l && f.push(l);else for (r in b) l = c(b[r], r, d), null != l && f.push(l);
		return cb.apply([], f);
	  },
	  guid: 1,
	  proxy: function (b, c) {
		var d, g, l;
		if ("string" == typeof c && (d = b[c], c = b, b = d), q.isFunction(b)) return g = Aa.call(arguments, 2), l = function () {
		  return b.apply(c || this, g.concat(Aa.call(arguments)));
		}, l.guid = b.guid = b.guid || q.guid++, l;
	  },
	  now: Date.now,
	  support: fa
	});
	"function" == typeof Symbol && (q.fn[Symbol.iterator] = wa[Symbol.iterator]);
	q.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function (b, c) {
	  Ma["[object " + c + "]"] = c.toLowerCase();
	});
	var Ba,
	  gb = b,
	  da = function (b, c, d, g) {
		var l,
		  r,
		  e,
		  f,
		  p,
		  j = c && c.ownerDocument,
		  t = c ? c.nodeType : 9;
		if (d = d || [], "string" != typeof b || !b || 1 !== t && 9 !== t && 11 !== t) return d;
		if (!g && ((c ? c.ownerDocument || c : xa) !== aa && ya(c), c = c || aa, na)) {
		  if (11 !== t && (f = Rc.exec(b))) if (l = f[1]) {
			if (9 === t) {
			  if (!(r = c.getElementById(l))) return d;
			  if (r.id === l) return d.push(r), d;
			} else {
			  if (j && (r = j.getElementById(l)) && tb(c, r) && r.id === l) return d.push(r), d;
			}
		  } else {
			if (f[2]) return Oa.apply(d, c.getElementsByTagName(b)), d;
			if ((l = f[3]) && ga.getElementsByClassName && c.getElementsByClassName) return Oa.apply(d, c.getElementsByClassName(l)), d;
		  }
		  if (ga.qsa && !Ib[b + " "] && (!la || !la.test(b))) {
			if (1 !== t) j = c, p = b;else if ("object" !== c.nodeName.toLowerCase()) {
			  (e = c.getAttribute("id")) ? e = e.replace(fc, gc) : c.setAttribute("id", e = ka);
			  r = Pa(b);
			  for (l = r.length; l--;) r[l] = "#" + e + " " + Va(r[l]);
			  p = r.join(",");
			  j = Ub.test(b) && hb(c.parentNode) || c;
			}
			if (p) try {
			  return Oa.apply(d, j.querySelectorAll(p)), d;
			} catch (m) {} finally {
			  e === ka && c.removeAttribute("id");
			}
		  }
		}
		return ib(b.replace(Jb, "$1"), c, d, g);
	  },
	  jb = function () {
		function b(d, g) {
		  return c.push(d + " ") > Y.cacheLength && delete b[c.shift()], b[d + " "] = g;
		}
		var c = [];
		return b;
	  },
	  qa = function (b) {
		return b[ka] = !0, b;
	  },
	  ta = function (b) {
		var c = aa.createElement("fieldset");
		try {
		  return !!b(c);
		} catch (d) {
		  return !1;
		} finally {
		  c.parentNode && c.parentNode.removeChild(c);
		}
	  },
	  kb = function (b, c) {
		for (var d = b.split("|"), g = d.length; g--;) Y.attrHandle[d[g]] = c;
	  },
	  ub = function (b, c) {
		var d = c && b,
		  g = d && 1 === b.nodeType && 1 === c.nodeType && b.sourceIndex - c.sourceIndex;
		if (g) return g;
		if (d) for (; d = d.nextSibling;) if (d === c) return -1;
		return b ? 1 : -1;
	  },
	  vb = function (b) {
		return function (c) {
		  return "input" === c.nodeName.toLowerCase() && c.type === b;
		};
	  },
	  Kb = function (b) {
		return function (c) {
		  var d = c.nodeName.toLowerCase();
		  return ("input" === d || "button" === d) && c.type === b;
		};
	  },
	  wb = function (b) {
		return function (c) {
		  return "form" in c ? c.parentNode && !1 === c.disabled ? "label" in c ? "label" in c.parentNode ? c.parentNode.disabled === b : c.disabled === b : c.isDisabled === b || c.isDisabled !== !b && Sc(c) === b : c.disabled === b : "label" in c && c.disabled === b;
		};
	  },
	  Ea = function (b) {
		return qa(function (c) {
		  return c = +c, qa(function (d, g) {
			for (var l, r = b([], d.length, c), e = r.length; e--;) d[l = r[e]] && (d[l] = !(g[l] = d[l]));
		  });
		});
	  },
	  hb = function (b) {
		return b && "undefined" != typeof b.getElementsByTagName && b;
	  },
	  xb = function () {},
	  Va = function (b) {
		for (var c = 0, d = b.length, g = ""; c < d; c++) g += b[c].value;
		return g;
	  },
	  Wa = function (b, c, d) {
		var g = c.dir,
		  l = c.next,
		  r = l || g,
		  e = d && "parentNode" === r,
		  f = Tc++;
		return c.first ? function (c, d, l) {
		  for (; c = c[g];) if (1 === c.nodeType || e) return b(c, d, l);
		  return !1;
		} : function (c, d, p) {
		  var j,
			t,
			V,
			m = [Fa, f];
		  if (p) for (; c = c[g];) {
			if ((1 === c.nodeType || e) && b(c, d, p)) return !0;
		  } else for (; c = c[g];) if (1 === c.nodeType || e) if (V = c[ka] || (c[ka] = {}), t = V[c.uniqueID] || (V[c.uniqueID] = {}), l && l === c.nodeName.toLowerCase()) c = c[g] || c;else {
			if ((j = t[r]) && j[0] === Fa && j[1] === f) return m[2] = j[2];
			if (t[r] = m, m[2] = b(c, d, p)) return !0;
		  }
		  return !1;
		};
	  },
	  Xa = function (b) {
		return 1 < b.length ? function (c, d, g) {
		  for (var l = b.length; l--;) if (!b[l](c, d, g)) return !1;
		  return !0;
		} : b[0];
	  },
	  Qa = function (b, c, d, g, l) {
		for (var r, e = [], f = 0, p = b.length, j = null != c; f < p; f++) (r = b[f]) && (d && !d(r, g, l) || (e.push(r), j && c.push(f)));
		return e;
	  },
	  Ya = function (b, c, d, g, l, r) {
		return g && !g[ka] && (g = Ya(g)), l && !l[ka] && (l = Ya(l, r)), qa(function (r, e, f, p) {
		  var j,
			t,
			m = [],
			O = [],
			s = e.length,
			q;
		  if (!(q = r)) {
			q = c || "*";
			for (var z = f.nodeType ? [f] : f, E = [], X = 0, L = z.length; X < L; X++) da(q, z[X], E);
			q = E;
		  }
		  q = !b || !r && c ? q : Qa(q, m, b, f, p);
		  z = d ? l || (r ? b : s || g) ? [] : e : q;
		  if (d && d(q, z, f, p), g) {
			j = Qa(z, O);
			g(j, [], f, p);
			for (f = j.length; f--;) (t = j[f]) && (z[O[f]] = !(q[O[f]] = t));
		  }
		  if (r) {
			if (l || b) {
			  if (l) {
				j = [];
				for (f = z.length; f--;) (t = z[f]) && j.push(q[f] = t);
				l(null, z = [], j, p);
			  }
			  for (f = z.length; f--;) (t = z[f]) && -1 < (j = l ? Za(r, t) : m[f]) && (r[j] = !(e[j] = t));
			}
		  } else z = Qa(z === e ? z.splice(s, z.length) : z), l ? l(null, e, z, p) : Oa.apply(e, z);
		});
	  },
	  $a = function (b) {
		var c,
		  d,
		  g,
		  l = b.length,
		  r = Y.relative[b[0].type];
		d = r || Y.relative[" "];
		for (var e = r ? 1 : 0, f = Wa(function (b) {
			return b === c;
		  }, d, !0), j = Wa(function (b) {
			return -1 < Za(c, b);
		  }, d, !0), p = [function (b, d, g) {
			b = !r && (g || d !== Ra) || ((c = d).nodeType ? f(b, d, g) : j(b, d, g));
			return c = null, b;
		  }]; e < l; e++) if (d = Y.relative[b[e].type]) p = [Wa(Xa(p), d)];else {
		  if (d = Y.filter[b[e].type].apply(null, b[e].matches), d[ka]) {
			for (g = ++e; g < l && !Y.relative[b[g].type]; g++);
			return Ya(1 < e && Xa(p), 1 < e && Va(b.slice(0, e - 1).concat({
			  value: " " === b[e - 2].type ? "*" : ""
			})).replace(Jb, "$1"), d, e < g && $a(b.slice(e, g)), g < l && $a(b = b.slice(g)), g < l && Va(b));
		  }
		  p.push(d);
		}
		return Xa(p);
	  },
	  Ga,
	  ga,
	  Y,
	  Sa,
	  lb,
	  Pa,
	  ab,
	  ib,
	  Ra,
	  za,
	  Ha,
	  ya,
	  aa,
	  oa,
	  na,
	  la,
	  Ca,
	  Ta,
	  tb,
	  ka = "sizzle" + 1 * new Date(),
	  xa = gb.document,
	  Fa = 0,
	  Tc = 0,
	  hc = jb(),
	  ic = jb(),
	  Ib = jb(),
	  Vb = function (b, c) {
		return b === c && (Ha = !0), 0;
	  },
	  Uc = {}.hasOwnProperty,
	  bb = [],
	  Vc = bb.pop,
	  Wc = bb.push,
	  Oa = bb.push,
	  jc = bb.slice,
	  Za = function (b, c) {
		for (var d = 0, g = b.length; d < g; d++) if (b[d] === c) return d;
		return -1;
	  },
	  Xc = /[\x20\t\r\n\f]+/g,
	  Jb = /^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,
	  Yc = /^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,
	  Zc = /^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,
	  $c = /=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,
	  ad = RegExp(":((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\0-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
	  bd = /^(?:\\.|[\w-]|[^\x00-\xa0])+$/,
	  Lb = {
		ID: /^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,
		CLASS: /^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,
		TAG: /^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,
		ATTR: RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\0-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),
		PSEUDO: RegExp("^:((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\0-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
		CHILD: RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)", "i"),
		bool: RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$", "i"),
		needsContext: RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)", "i")
	  },
	  cd = /^(?:input|select|textarea|button)$/i,
	  dd = /^h\d$/i,
	  yb = /^[^{]+\{\s*\[native \w/,
	  Rc = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
	  Ub = /[+~]/,
	  Ia = /\\([\da-f]{1,6}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,
	  Ja = function (b, c, d) {
		b = "0x" + c - 65536;
		return b !== b || d ? c : 0 > b ? String.fromCharCode(b + 65536) : String.fromCharCode(b >> 10 | 55296, 1023 & b | 56320);
	  },
	  fc = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,
	  gc = function (b, c) {
		return c ? "\0" === b ? "�" : b.slice(0, -1) + "\\" + b.charCodeAt(b.length - 1).toString(16) + " " : "\\" + b;
	  },
	  kc = function () {
		ya();
	  },
	  Sc = Wa(function (b) {
		return !0 === b.disabled && ("form" in b || "label" in b);
	  }, {
		dir: "parentNode",
		next: "legend"
	  });
	try {
	  Oa.apply(bb = jc.call(xa.childNodes), xa.childNodes), bb[xa.childNodes.length].nodeType;
	} catch (Gd) {
	  Oa = {
		apply: bb.length ? function (b, c) {
		  Wc.apply(b, jc.call(c));
		} : function (b, c) {
		  for (var d = b.length, g = 0; b[d++] = c[g++];);
		  b.length = d - 1;
		}
	  };
	}
	ga = da.support = {};
	lb = da.isXML = function (b) {
	  b = b && (b.ownerDocument || b).documentElement;
	  return !!b && "HTML" !== b.nodeName;
	};
	ya = da.setDocument = function (b) {
	  var c, d;
	  b = b ? b.ownerDocument || b : xa;
	  return b !== aa && 9 === b.nodeType && b.documentElement ? (aa = b, oa = aa.documentElement, na = !lb(aa), xa !== aa && (d = aa.defaultView) && d.top !== d && (d.addEventListener ? d.addEventListener("unload", kc, !1) : d.attachEvent && d.attachEvent("onunload", kc)), ga.attributes = ta(function (b) {
		return b.className = "i", !b.getAttribute("className");
	  }), ga.getElementsByTagName = ta(function (b) {
		return b.appendChild(aa.createComment("")), !b.getElementsByTagName("*").length;
	  }), ga.getElementsByClassName = yb.test(aa.getElementsByClassName), ga.getById = ta(function (b) {
		return oa.appendChild(b).id = ka, !aa.getElementsByName || !aa.getElementsByName(ka).length;
	  }), ga.getById ? (Y.filter.ID = function (b) {
		var c = b.replace(Ia, Ja);
		return function (b) {
		  return b.getAttribute("id") === c;
		};
	  }, Y.find.ID = function (b, c) {
		if ("undefined" != typeof c.getElementById && na) {
		  var d = c.getElementById(b);
		  return d ? [d] : [];
		}
	  }) : (Y.filter.ID = function (b) {
		var c = b.replace(Ia, Ja);
		return function (b) {
		  return (b = "undefined" != typeof b.getAttributeNode && b.getAttributeNode("id")) && b.value === c;
		};
	  }, Y.find.ID = function (b, c) {
		if ("undefined" != typeof c.getElementById && na) {
		  var d,
			g,
			l,
			ea = c.getElementById(b);
		  if (ea) {
			if (d = ea.getAttributeNode("id"), d && d.value === b) return [ea];
			l = c.getElementsByName(b);
			for (g = 0; ea = l[g++];) if (d = ea.getAttributeNode("id"), d && d.value === b) return [ea];
		  }
		  return [];
		}
	  }), Y.find.TAG = ga.getElementsByTagName ? function (b, c) {
		return "undefined" != typeof c.getElementsByTagName ? c.getElementsByTagName(b) : ga.qsa ? c.querySelectorAll(b) : void 0;
	  } : function (b, c) {
		var d,
		  g = [],
		  l = 0,
		  ea = c.getElementsByTagName(b);
		if ("*" === b) {
		  for (; d = ea[l++];) 1 === d.nodeType && g.push(d);
		  return g;
		}
		return ea;
	  }, Y.find.CLASS = ga.getElementsByClassName && function (b, c) {
		if ("undefined" != typeof c.getElementsByClassName && na) return c.getElementsByClassName(b);
	  }, Ca = [], la = [], (ga.qsa = yb.test(aa.querySelectorAll)) && (ta(function (b) {
		oa.appendChild(b).innerHTML = "<a id='" + ka + "'></a><select id='" + ka + "-\r\\' msallowcapture=''><option selected=''></option></select>";
		b.querySelectorAll("[msallowcapture^='']").length && la.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
		b.querySelectorAll("[selected]").length || la.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");
		b.querySelectorAll("[id~=" + ka + "-]").length || la.push("~=");
		b.querySelectorAll(":checked").length || la.push(":checked");
		b.querySelectorAll("a#" + ka + "+*").length || la.push(".#.+[+~]");
	  }), ta(function (b) {
		b.innerHTML = "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
		var c = aa.createElement("input");
		c.setAttribute("type", "hidden");
		b.appendChild(c).setAttribute("name", "D");
		b.querySelectorAll("[name=d]").length && la.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
		2 !== b.querySelectorAll(":enabled").length && la.push(":enabled", ":disabled");
		oa.appendChild(b).disabled = !0;
		2 !== b.querySelectorAll(":disabled").length && la.push(":enabled", ":disabled");
		b.querySelectorAll("*,:x");
		la.push(",.*:");
	  })), (ga.matchesSelector = yb.test(Ta = oa.matches || oa.webkitMatchesSelector || oa.mozMatchesSelector || oa.oMatchesSelector || oa.msMatchesSelector)) && ta(function (b) {
		ga.disconnectedMatch = Ta.call(b, "*");
		Ta.call(b, "[s!='']:x");
		Ca.push("!=", ":((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\0-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\0-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)");
	  }), la = la.length && RegExp(la.join("|")), Ca = Ca.length && RegExp(Ca.join("|")), c = yb.test(oa.compareDocumentPosition), tb = c || yb.test(oa.contains) ? function (b, c) {
		var d = 9 === b.nodeType ? b.documentElement : b,
		  g = c && c.parentNode;
		return b === g || !(!g || 1 !== g.nodeType || !(d.contains ? d.contains(g) : b.compareDocumentPosition && 16 & b.compareDocumentPosition(g)));
	  } : function (b, c) {
		if (c) for (; c = c.parentNode;) if (c === b) return !0;
		return !1;
	  }, Vb = c ? function (b, c) {
		if (b === c) return Ha = !0, 0;
		var d = !b.compareDocumentPosition - !c.compareDocumentPosition;
		return d ? d : (d = (b.ownerDocument || b) === (c.ownerDocument || c) ? b.compareDocumentPosition(c) : 1, 1 & d || !ga.sortDetached && c.compareDocumentPosition(b) === d ? b === aa || b.ownerDocument === xa && tb(xa, b) ? -1 : c === aa || c.ownerDocument === xa && tb(xa, c) ? 1 : za ? Za(za, b) - Za(za, c) : 0 : 4 & d ? -1 : 1);
	  } : function (b, c) {
		if (b === c) return Ha = !0, 0;
		var d,
		  g = 0;
		d = b.parentNode;
		var l = c.parentNode,
		  ea = [b],
		  r = [c];
		if (!d || !l) return b === aa ? -1 : c === aa ? 1 : d ? -1 : l ? 1 : za ? Za(za, b) - Za(za, c) : 0;
		if (d === l) return ub(b, c);
		for (d = b; d = d.parentNode;) ea.unshift(d);
		for (d = c; d = d.parentNode;) r.unshift(d);
		for (; ea[g] === r[g];) g++;
		return g ? ub(ea[g], r[g]) : ea[g] === xa ? -1 : r[g] === xa ? 1 : 0;
	  }, aa) : aa;
	};
	da.matches = function (b, c) {
	  return da(b, null, null, c);
	};
	da.matchesSelector = function (b, c) {
	  if ((b.ownerDocument || b) !== aa && ya(b), c = c.replace($c, "='$1']"), ga.matchesSelector && na && !Ib[c + " "] && (!Ca || !Ca.test(c)) && (!la || !la.test(c))) try {
		var d = Ta.call(b, c);
		if (d || ga.disconnectedMatch || b.document && 11 !== b.document.nodeType) return d;
	  } catch (g) {}
	  return 0 < da(c, aa, null, [b]).length;
	};
	da.contains = function (b, c) {
	  return (b.ownerDocument || b) !== aa && ya(b), tb(b, c);
	};
	da.attr = function (b, c) {
	  (b.ownerDocument || b) !== aa && ya(b);
	  var d = Y.attrHandle[c.toLowerCase()],
		d = d && Uc.call(Y.attrHandle, c.toLowerCase()) ? d(b, c, !na) : void 0;
	  return void 0 !== d ? d : ga.attributes || !na ? b.getAttribute(c) : (d = b.getAttributeNode(c)) && d.specified ? d.value : null;
	};
	da.escape = function (b) {
	  return (b + "").replace(fc, gc);
	};
	da.error = function (b) {
	  throw Error("Syntax error, unrecognized expression: " + b);
	};
	da.uniqueSort = function (b) {
	  var c,
		d = [],
		g = 0,
		l = 0;
	  if (Ha = !ga.detectDuplicates, za = !ga.sortStable && b.slice(0), b.sort(Vb), Ha) {
		for (; c = b[l++];) c === b[l] && (g = d.push(l));
		for (; g--;) b.splice(d[g], 1);
	  }
	  return za = null, b;
	};
	Sa = da.getText = function (b) {
	  var c,
		d = "",
		g = 0;
	  if (c = b.nodeType) {
		if (1 === c || 9 === c || 11 === c) {
		  if ("string" == typeof b.textContent) return b.textContent;
		  for (b = b.firstChild; b; b = b.nextSibling) d += Sa(b);
		} else {
		  if (3 === c || 4 === c) return b.nodeValue;
		}
	  } else for (; c = b[g++];) d += Sa(c);
	  return d;
	};
	Y = da.selectors = {
	  cacheLength: 50,
	  createPseudo: qa,
	  match: Lb,
	  attrHandle: {},
	  find: {},
	  relative: {
		">": {
		  dir: "parentNode",
		  first: !0
		},
		" ": {
		  dir: "parentNode"
		},
		"+": {
		  dir: "previousSibling",
		  first: !0
		},
		"~": {
		  dir: "previousSibling"
		}
	  },
	  preFilter: {
		ATTR: function (b) {
		  return b[1] = b[1].replace(Ia, Ja), b[3] = (b[3] || b[4] || b[5] || "").replace(Ia, Ja), "~=" === b[2] && (b[3] = " " + b[3] + " "), b.slice(0, 4);
		},
		CHILD: function (b) {
		  return b[1] = b[1].toLowerCase(), "nth" === b[1].slice(0, 3) ? (b[3] || da.error(b[0]), b[4] = +(b[4] ? b[5] + (b[6] || 1) : 2 * ("even" === b[3] || "odd" === b[3])), b[5] = +(b[7] + b[8] || "odd" === b[3])) : b[3] && da.error(b[0]), b;
		},
		PSEUDO: function (b) {
		  var c,
			d = !b[6] && b[2];
		  return Lb.CHILD.test(b[0]) ? null : (b[3] ? b[2] = b[4] || b[5] || "" : d && ad.test(d) && (c = Pa(d, !0)) && (c = d.indexOf(")", d.length - c) - d.length) && (b[0] = b[0].slice(0, c), b[2] = d.slice(0, c)), b.slice(0, 3));
		}
	  },
	  filter: {
		TAG: function (b) {
		  var c = b.replace(Ia, Ja).toLowerCase();
		  return "*" === b ? function () {
			return !0;
		  } : function (b) {
			return b.nodeName && b.nodeName.toLowerCase() === c;
		  };
		},
		CLASS: function (b) {
		  var c = hc[b + " "];
		  return c || (c = RegExp("(^|[\\x20\\t\\r\\n\\f])" + b + "([\\x20\\t\\r\\n\\f]|$)")) && hc(b, function (b) {
			return c.test("string" == typeof b.className && b.className || "undefined" != typeof b.getAttribute && b.getAttribute("class") || "");
		  });
		},
		ATTR: function (b, c, d) {
		  return function (g) {
			g = da.attr(g, b);
			return null == g ? "!=" === c : !c || (g += "", "=" === c ? g === d : "!=" === c ? g !== d : "^=" === c ? d && 0 === g.indexOf(d) : "*=" === c ? d && -1 < g.indexOf(d) : "$=" === c ? d && g.slice(-d.length) === d : "~=" === c ? -1 < (" " + g.replace(Xc, " ") + " ").indexOf(d) : "|=" === c && (g === d || g.slice(0, d.length + 1) === d + "-"));
		  };
		},
		CHILD: function (b, c, d, g, l) {
		  var r = "nth" !== b.slice(0, 3),
			e = "last" !== b.slice(-4),
			f = "of-type" === c;
		  return 1 === g && 0 === l ? function (b) {
			return !!b.parentNode;
		  } : function (c, d, p) {
			var j, t, m, V, O, q;
			d = r !== e ? "nextSibling" : "previousSibling";
			var z = c.parentNode,
			  s = f && c.nodeName.toLowerCase();
			p = !p && !f;
			var E = !1;
			if (z) {
			  if (r) {
				for (; d;) {
				  for (V = c; V = V[d];) if (f ? V.nodeName.toLowerCase() === s : 1 === V.nodeType) return !1;
				  q = d = "only" === b && !q && "nextSibling";
				}
				return !0;
			  }
			  if (q = [e ? z.firstChild : z.lastChild], e && p) {
				V = z;
				m = V[ka] || (V[ka] = {});
				t = m[V.uniqueID] || (m[V.uniqueID] = {});
				j = t[b] || [];
				E = (O = j[0] === Fa && j[1]) && j[2];
				for (V = O && z.childNodes[O]; V = ++O && V && V[d] || (E = O = 0) || q.pop();) if (1 === V.nodeType && ++E && V === c) {
				  t[b] = [Fa, O, E];
				  break;
				}
			  } else if (p && (V = c, m = V[ka] || (V[ka] = {}), t = m[V.uniqueID] || (m[V.uniqueID] = {}), j = t[b] || [], O = j[0] === Fa && j[1], E = O), !1 === E) for (; (V = ++O && V && V[d] || (E = O = 0) || q.pop()) && (!(f ? V.nodeName.toLowerCase() === s : 1 === V.nodeType) || !++E || !(p && (m = V[ka] || (V[ka] = {}), t = m[V.uniqueID] || (m[V.uniqueID] = {}), t[b] = [Fa, E]), V === c)););
			  return E -= l, E === g || 0 === E % g && 0 <= E / g;
			}
		  };
		},
		PSEUDO: function (b, c) {
		  var d,
			g = Y.pseudos[b] || Y.setFilters[b.toLowerCase()] || da.error("unsupported pseudo: " + b);
		  return g[ka] ? g(c) : 1 < g.length ? (d = [b, b, "", c], Y.setFilters.hasOwnProperty(b.toLowerCase()) ? qa(function (b, d) {
			for (var l, r = g(b, c), e = r.length; e--;) l = Za(b, r[e]), b[l] = !(d[l] = r[e]);
		  }) : function (b) {
			return g(b, 0, d);
		  }) : g;
		}
	  },
	  pseudos: {
		not: qa(function (b) {
		  var c = [],
			d = [],
			g = ab(b.replace(Jb, "$1"));
		  return g[ka] ? qa(function (b, c, d, l) {
			var r;
			d = g(b, null, l, []);
			for (l = b.length; l--;) (r = d[l]) && (b[l] = !(c[l] = r));
		  }) : function (b, l, r) {
			return c[0] = b, g(c, null, r, d), c[0] = null, !d.pop();
		  };
		}),
		has: qa(function (b) {
		  return function (c) {
			return 0 < da(b, c).length;
		  };
		}),
		contains: qa(function (b) {
		  return b = b.replace(Ia, Ja), function (c) {
			return -1 < (c.textContent || c.innerText || Sa(c)).indexOf(b);
		  };
		}),
		lang: qa(function (b) {
		  return bd.test(b || "") || da.error("unsupported lang: " + b), b = b.replace(Ia, Ja).toLowerCase(), function (c) {
			var d;
			do if (d = na ? c.lang : c.getAttribute("xml:lang") || c.getAttribute("lang")) return d = d.toLowerCase(), d === b || 0 === d.indexOf(b + "-"); while ((c = c.parentNode) && 1 === c.nodeType);
			return !1;
		  };
		}),
		target: function (b) {
		  var c = gb.location && gb.location.hash;
		  return c && c.slice(1) === b.id;
		},
		root: function (b) {
		  return b === oa;
		},
		focus: function (b) {
		  return b === aa.activeElement && (!aa.hasFocus || aa.hasFocus()) && !(!b.type && !b.href && !~b.tabIndex);
		},
		enabled: wb(!1),
		disabled: wb(!0),
		checked: function (b) {
		  var c = b.nodeName.toLowerCase();
		  return "input" === c && !!b.checked || "option" === c && !!b.selected;
		},
		selected: function (b) {
		  return b.parentNode && b.parentNode.selectedIndex, !0 === b.selected;
		},
		empty: function (b) {
		  for (b = b.firstChild; b; b = b.nextSibling) if (6 > b.nodeType) return !1;
		  return !0;
		},
		parent: function (b) {
		  return !Y.pseudos.empty(b);
		},
		header: function (b) {
		  return dd.test(b.nodeName);
		},
		input: function (b) {
		  return cd.test(b.nodeName);
		},
		button: function (b) {
		  var c = b.nodeName.toLowerCase();
		  return "input" === c && "button" === b.type || "button" === c;
		},
		text: function (b) {
		  var c;
		  return "input" === b.nodeName.toLowerCase() && "text" === b.type && (null == (c = b.getAttribute("type")) || "text" === c.toLowerCase());
		},
		first: Ea(function () {
		  return [0];
		}),
		last: Ea(function (b, c) {
		  return [c - 1];
		}),
		eq: Ea(function (b, c, d) {
		  return [0 > d ? d + c : d];
		}),
		even: Ea(function (b, c) {
		  for (var d = 0; d < c; d += 2) b.push(d);
		  return b;
		}),
		odd: Ea(function (b, c) {
		  for (var d = 1; d < c; d += 2) b.push(d);
		  return b;
		}),
		lt: Ea(function (b, c, d) {
		  for (c = 0 > d ? d + c : d; 0 <= --c;) b.push(c);
		  return b;
		}),
		gt: Ea(function (b, c, d) {
		  for (d = 0 > d ? d + c : d; ++d < c;) b.push(d);
		  return b;
		})
	  }
	};
	Y.pseudos.nth = Y.pseudos.eq;
	for (Ga in {
	  radio: !0,
	  checkbox: !0,
	  file: !0,
	  password: !0,
	  image: !0
	}) Y.pseudos[Ga] = vb(Ga);
	for (Ga in {
	  submit: !0,
	  reset: !0
	}) Y.pseudos[Ga] = Kb(Ga);
	xb.prototype = Y.filters = Y.pseudos;
	Y.setFilters = new xb();
	Pa = da.tokenize = function (b, c) {
	  var d, g, l, r, e, f, j;
	  if (e = ic[b + " "]) return c ? 0 : e.slice(0);
	  e = b;
	  f = [];
	  for (j = Y.preFilter; e;) {
		d && !(g = Yc.exec(e)) || (g && (e = e.slice(g[0].length) || e), f.push(l = []));
		d = !1;
		(g = Zc.exec(e)) && (d = g.shift(), l.push({
		  value: d,
		  type: g[0].replace(Jb, " ")
		}), e = e.slice(d.length));
		for (r in Y.filter) !(g = Lb[r].exec(e)) || j[r] && !(g = j[r](g)) || (d = g.shift(), l.push({
		  value: d,
		  type: r,
		  matches: g
		}), e = e.slice(d.length));
		if (!d) break;
	  }
	  return c ? e.length : e ? da.error(b) : ic(b, f).slice(0);
	};
	Ba = (ab = da.compile = function (b, c) {
	  var d,
		g = [],
		l = [],
		r = Ib[b + " "];
	  if (!r) {
		c || (c = Pa(b));
		for (d = c.length; d--;) r = $a(c[d]), r[ka] ? g.push(r) : l.push(r);
		d = Ib;
		var e = 0 < g.length,
		  f = 0 < l.length,
		  r = function (b, c, d, r, ea) {
			var j,
			  p,
			  t,
			  m = 0,
			  O = "0",
			  V = b && [],
			  q = [],
			  z = Ra,
			  s = b || f && Y.find.TAG("*", ea),
			  E = Fa += null == z ? 1 : Math.random() || 0.1,
			  X = s.length;
			for (ea && (Ra = c === aa || c || ea); O !== X && null != (j = s[O]); O++) {
			  if (f && j) {
				p = 0;
				for (c || j.ownerDocument === aa || (ya(j), d = !na); t = l[p++];) if (t(j, c || aa, d)) {
				  r.push(j);
				  break;
				}
				ea && (Fa = E);
			  }
			  e && ((j = !t && j) && m--, b && V.push(j));
			}
			if (m += O, e && O !== m) {
			  for (p = 0; t = g[p++];) t(V, q, c, d);
			  if (b) {
				if (0 < m) for (; O--;) V[O] || q[O] || (q[O] = Vc.call(r));
				q = Qa(q);
			  }
			  Oa.apply(r, q);
			  ea && !b && 0 < q.length && 1 < m + g.length && da.uniqueSort(r);
			}
			return ea && (Fa = E, Ra = z), V;
		  },
		  r = e ? qa(r) : r,
		  r = d(b, r);
		r.selector = b;
	  }
	  return r;
	}, ib = da.select = function (b, c, d, g) {
	  var l,
		r,
		e,
		f,
		j,
		p = "function" == typeof b && b,
		t = !g && Pa(b = p.selector || b);
	  if (d = d || [], 1 === t.length) {
		if (r = t[0] = t[0].slice(0), 2 < r.length && "ID" === (e = r[0]).type && 9 === c.nodeType && na && Y.relative[r[1].type]) {
		  if (c = (Y.find.ID(e.matches[0].replace(Ia, Ja), c) || [])[0], !c) return d;
		  p && (c = c.parentNode);
		  b = b.slice(r.shift().value.length);
		}
		for (l = Lb.needsContext.test(b) ? 0 : r.length; l-- && !(e = r[l], Y.relative[f = e.type]);) if ((j = Y.find[f]) && (g = j(e.matches[0].replace(Ia, Ja), Ub.test(r[0].type) && hb(c.parentNode) || c))) {
		  if (r.splice(l, 1), b = g.length && Va(r), !b) return Oa.apply(d, g), d;
		  break;
		}
	  }
	  return (p || ab(b, t))(g, c, !na, d, !c || Ub.test(b) && hb(c.parentNode) || c), d;
	}, ga.sortStable = ka.split("").sort(Vb).join("") === ka, ga.detectDuplicates = !!Ha, ya(), ga.sortDetached = ta(function (b) {
	  return 1 & b.compareDocumentPosition(aa.createElement("fieldset"));
	}), ta(function (b) {
	  return b.innerHTML = "<a href='#'></a>", "#" === b.firstChild.getAttribute("href");
	}) || kb("type|href|height|width", function (b, c, d) {
	  if (!d) return b.getAttribute(c, "type" === c.toLowerCase() ? 1 : 2);
	}), ga.attributes && ta(function (b) {
	  return b.innerHTML = "<input/>", b.firstChild.setAttribute("value", ""), "" === b.firstChild.getAttribute("value");
	}) || kb("value", function (b, c, d) {
	  if (!d && "input" === b.nodeName.toLowerCase()) return b.defaultValue;
	}), ta(function (b) {
	  return null == b.getAttribute("disabled");
	}) || kb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", function (b, c, d) {
	  var g;
	  if (!d) return !0 === b[c] ? c.toLowerCase() : (g = b.getAttributeNode(c)) && g.specified ? g.value : null;
	}), da);
	q.find = Ba;
	q.expr = Ba.selectors;
	q.expr[":"] = q.expr.pseudos;
	q.uniqueSort = q.unique = Ba.uniqueSort;
	q.text = Ba.getText;
	q.isXMLDoc = Ba.isXML;
	q.contains = Ba.contains;
	q.escapeSelector = Ba.escape;
	var mb = function (b, c, d) {
		for (var g = [], l = void 0 !== d; (b = b[c]) && 9 !== b.nodeType;) if (1 === b.nodeType) {
		  if (l && q(b).is(d)) break;
		  g.push(b);
		}
		return g;
	  },
	  lc = function (b, c) {
		for (var d = []; b; b = b.nextSibling) 1 === b.nodeType && b !== c && d.push(b);
		return d;
	  },
	  mc = q.expr.match.needsContext,
	  nc = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
	  Ic = /^.[^:#\[\.,]*$/;
	q.filter = function (b, c, d) {
	  var g = c[0];
	  return d && (b = ":not(" + b + ")"), 1 === c.length && 1 === g.nodeType ? q.find.matchesSelector(g, b) ? [g] : [] : q.find.matches(b, q.grep(c, function (b) {
		return 1 === b.nodeType;
	  }));
	};
	q.fn.extend({
	  find: function (b) {
		var c,
		  d,
		  g = this.length,
		  l = this;
		if ("string" != typeof b) return this.pushStack(q(b).filter(function () {
		  for (c = 0; c < g; c++) if (q.contains(l[c], this)) return !0;
		}));
		d = this.pushStack([]);
		for (c = 0; c < g; c++) q.find(b, l[c], d);
		return 1 < g ? q.uniqueSort(d) : d;
	  },
	  filter: function (b) {
		return this.pushStack(j(this, b || [], !1));
	  },
	  not: function (b) {
		return this.pushStack(j(this, b || [], !0));
	  },
	  is: function (b) {
		return !!j(this, "string" == typeof b && mc.test(b) ? q(b) : b || [], !1).length;
	  }
	});
	var oc,
	  ed = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
	(q.fn.init = function (b, c, d) {
	  var g, l;
	  if (!b) return this;
	  if (d = d || oc, "string" == typeof b) {
		if (g = "<" === b[0] && ">" === b[b.length - 1] && 3 <= b.length ? [null, b, null] : ed.exec(b), !g || !g[1] && c) return !c || c.jquery ? (c || d).find(b) : this.constructor(c).find(b);
		if (g[1]) {
		  if (c = c instanceof q ? c[0] : c, q.merge(this, q.parseHTML(g[1], c && c.nodeType ? c.ownerDocument || c : Z, !0)), nc.test(g[1]) && q.isPlainObject(c)) for (g in c) q.isFunction(this[g]) ? this[g](c[g]) : this.attr(g, c[g]);
		  return this;
		}
		return l = Z.getElementById(g[2]), l && (this[0] = l, this.length = 1), this;
	  }
	  return b.nodeType ? (this[0] = b, this.length = 1, this) : q.isFunction(b) ? void 0 !== d.ready ? d.ready(b) : b(q) : q.makeArray(b, this);
	}).prototype = q.fn;
	oc = q(Z);
	var fd = /^(?:parents|prev(?:Until|All))/,
	  gd = {
		children: !0,
		contents: !0,
		next: !0,
		prev: !0
	  };
	q.fn.extend({
	  has: function (b) {
		var c = q(b, this),
		  d = c.length;
		return this.filter(function () {
		  for (var b = 0; b < d; b++) if (q.contains(this, c[b])) return !0;
		});
	  },
	  closest: function (b, c) {
		var d,
		  g = 0,
		  l = this.length,
		  r = [],
		  e = "string" != typeof b && q(b);
		if (!mc.test(b)) for (; g < l; g++) for (d = this[g]; d && d !== c; d = d.parentNode) if (11 > d.nodeType && (e ? -1 < e.index(d) : 1 === d.nodeType && q.find.matchesSelector(d, b))) {
		  r.push(d);
		  break;
		}
		return this.pushStack(1 < r.length ? q.uniqueSort(r) : r);
	  },
	  index: function (b) {
		return b ? "string" == typeof b ? La.call(q(b), this[0]) : La.call(this, b.jquery ? b[0] : b) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
	  },
	  add: function (b, c) {
		return this.pushStack(q.uniqueSort(q.merge(this.get(), q(b, c))));
	  },
	  addBack: function (b) {
		return this.add(null == b ? this.prevObject : this.prevObject.filter(b));
	  }
	});
	q.each({
	  parent: function (b) {
		return (b = b.parentNode) && 11 !== b.nodeType ? b : null;
	  },
	  parents: function (b) {
		return mb(b, "parentNode");
	  },
	  parentsUntil: function (b, c, d) {
		return mb(b, "parentNode", d);
	  },
	  next: function (b) {
		return n(b, "nextSibling");
	  },
	  prev: function (b) {
		return n(b, "previousSibling");
	  },
	  nextAll: function (b) {
		return mb(b, "nextSibling");
	  },
	  prevAll: function (b) {
		return mb(b, "previousSibling");
	  },
	  nextUntil: function (b, c, d) {
		return mb(b, "nextSibling", d);
	  },
	  prevUntil: function (b, c, d) {
		return mb(b, "previousSibling", d);
	  },
	  siblings: function (b) {
		return lc((b.parentNode || {}).firstChild, b);
	  },
	  children: function (b) {
		return lc(b.firstChild);
	  },
	  contents: function (b) {
		return f(b, "iframe") ? b.contentDocument : (f(b, "template") && (b = b.content || b), q.merge([], b.childNodes));
	  }
	}, function (b, c) {
	  q.fn[b] = function (d, g) {
		var l = q.map(this, c, d);
		return "Until" !== b.slice(-5) && (g = d), g && "string" == typeof g && (l = q.filter(g, l)), 1 < this.length && (gd[b] || q.uniqueSort(l), fd.test(b) && l.reverse()), this.pushStack(l);
	  };
	});
	var va = /[^\x20\t\r\n\f]+/g;
	q.Callbacks = function (b) {
	  var c;
	  if ("string" == typeof b) {
		var d = {};
		c = (q.each(b.match(va) || [], function (b, c) {
		  d[c] = !0;
		}), d);
	  } else c = q.extend({}, b);
	  b = c;
	  var g,
		l,
		r,
		e,
		f = [],
		j = [],
		p = -1,
		t = function () {
		  e = e || b.once;
		  for (r = g = !0; j.length; p = -1) for (l = j.shift(); ++p < f.length;) !1 === f[p].apply(l[0], l[1]) && b.stopOnFalse && (p = f.length, l = !1);
		  b.memory || (l = !1);
		  g = !1;
		  e && (f = l ? [] : "");
		},
		m = {
		  add: function () {
			return f && (l && !g && (p = f.length - 1, j.push(l)), function Oc(c) {
			  q.each(c, function (c, d) {
				q.isFunction(d) ? b.unique && m.has(d) || f.push(d) : d && d.length && "string" !== q.type(d) && Oc(d);
			  });
			}(arguments), l && !g && t()), this;
		  },
		  remove: function () {
			return q.each(arguments, function (b, c) {
			  for (var d; -1 < (d = q.inArray(c, f, d));) f.splice(d, 1), d <= p && p--;
			}), this;
		  },
		  has: function (b) {
			return b ? -1 < q.inArray(b, f) : 0 < f.length;
		  },
		  empty: function () {
			return f && (f = []), this;
		  },
		  disable: function () {
			return e = j = [], f = l = "", this;
		  },
		  disabled: function () {
			return !f;
		  },
		  lock: function () {
			return e = j = [], l || g || (f = l = ""), this;
		  },
		  locked: function () {
			return !!e;
		  },
		  fireWith: function (b, c) {
			return e || (c = c || [], c = [b, c.slice ? c.slice() : c], j.push(c), g || t()), this;
		  },
		  fire: function () {
			return m.fireWith(this, arguments), this;
		  },
		  fired: function () {
			return !!r;
		  }
		};
	  return m;
	};
	q.extend({
	  Deferred: function (c) {
		var d = [["notify", "progress", q.Callbacks("memory"), q.Callbacks("memory"), 2], ["resolve", "done", q.Callbacks("once memory"), q.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", q.Callbacks("once memory"), q.Callbacks("once memory"), 1, "rejected"]],
		  l = "pending",
		  r = {
			state: function () {
			  return l;
			},
			always: function () {
			  return e.done(arguments).fail(arguments), this;
			},
			"catch": function (b) {
			  return r.then(null, b);
			},
			pipe: function () {
			  var b = arguments;
			  return q.Deferred(function (c) {
				q.each(d, function (d, g) {
				  var l = q.isFunction(b[g[4]]) && b[g[4]];
				  e[g[1]](function () {
					var b = l && l.apply(this, arguments);
					b && q.isFunction(b.promise) ? b.promise().progress(c.notify).done(c.resolve).fail(c.reject) : c[g[0] + "With"](this, l ? [b] : arguments);
				  });
				});
				b = null;
			  }).promise();
			},
			then: function (c, l, r) {
			  function e(c, d, l, r) {
				return function () {
				  var j = this,
					p = arguments,
					t = function () {
					  var b, t;
					  if (!(c < f)) {
						if (b = l.apply(j, p), b === d.promise()) throw new TypeError("Thenable self-resolution");
						t = b && ("object" == typeof b || "function" == typeof b) && b.then;
						q.isFunction(t) ? r ? t.call(b, e(f, d, m, r), e(f, d, g, r)) : (f++, t.call(b, e(f, d, m, r), e(f, d, g, r), e(f, d, m, d.notifyWith))) : (l !== m && (j = void 0, p = [b]), (r || d.resolveWith)(j, p));
					  }
					},
					ea = r ? t : function () {
					  try {
						t();
					  } catch (b) {
						q.Deferred.exceptionHook && q.Deferred.exceptionHook(b, ea.stackTrace), c + 1 >= f && (l !== g && (j = void 0, p = [b]), d.rejectWith(j, p));
					  }
					};
				  c ? ea() : (q.Deferred.getStackHook && (ea.stackTrace = q.Deferred.getStackHook()), b.setTimeout(ea));
				};
			  }
			  var f = 0;
			  return q.Deferred(function (b) {
				d[0][3].add(e(0, b, q.isFunction(r) ? r : m, b.notifyWith));
				d[1][3].add(e(0, b, q.isFunction(c) ? c : m));
				d[2][3].add(e(0, b, q.isFunction(l) ? l : g));
			  }).promise();
			},
			promise: function (b) {
			  return null != b ? q.extend(b, r) : r;
			}
		  },
		  e = {};
		return q.each(d, function (b, c) {
		  var g = c[2],
			f = c[5];
		  r[c[1]] = g.add;
		  f && g.add(function () {
			l = f;
		  }, d[3 - b][2].disable, d[0][2].lock);
		  g.add(c[3].fire);
		  e[c[0]] = function () {
			return e[c[0] + "With"](this === e ? void 0 : this, arguments), this;
		  };
		  e[c[0] + "With"] = g.fireWith;
		}), r.promise(e), c && c.call(e, e), e;
	  },
	  when: function (b) {
		var c = arguments.length,
		  d = c,
		  g = Array(d),
		  l = Aa.call(arguments),
		  r = q.Deferred(),
		  e = function (b) {
			return function (d) {
			  g[b] = this;
			  l[b] = 1 < arguments.length ? Aa.call(arguments) : d;
			  --c || r.resolveWith(g, l);
			};
		  };
		if (1 >= c && (s(b, r.done(e(d)).resolve, r.reject, !c), "pending" === r.state() || q.isFunction(l[d] && l[d].then))) return r.then();
		for (; d--;) s(l[d], e(d), r.reject);
		return r.promise();
	  }
	});
	var hd = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
	q.Deferred.exceptionHook = function (c, d) {
	  b.console && b.console.warn && c && hd.test(c.name) && b.console.warn("jQuery.Deferred exception: " + c.message, c.stack, d);
	};
	q.readyException = function (c) {
	  b.setTimeout(function () {
		throw c;
	  });
	};
	var Wb = q.Deferred();
	q.fn.ready = function (b) {
	  return Wb.then(b)["catch"](function (b) {
		q.readyException(b);
	  }), this;
	};
	q.extend({
	  isReady: !1,
	  readyWait: 1,
	  ready: function (b) {
		(!0 === b ? --q.readyWait : q.isReady) || (q.isReady = !0, !0 !== b && 0 < --q.readyWait || Wb.resolveWith(Z, [q]));
	  }
	});
	q.ready.then = Wb.then;
	"complete" === Z.readyState || "loading" !== Z.readyState && !Z.documentElement.doScroll ? b.setTimeout(q.ready) : (Z.addEventListener("DOMContentLoaded", A), b.addEventListener("load", A));
	var Ka = function (b, c, d, g, l, r, e) {
		var f = 0,
		  j = b.length,
		  p = null == d;
		if ("object" === q.type(d)) for (f in l = !0, d) Ka(b, c, f, d[f], !0, r, e);else if (void 0 !== g && (l = !0, q.isFunction(g) || (e = !0), p && (e ? (c.call(b, g), c = null) : (p = c, c = function (b, c, d) {
		  return p.call(q(b), d);
		})), c)) for (; f < j; f++) c(b[f], d, e ? g : g.call(b[f], f, c(b[f], d)));
		return l ? b : p ? c.call(b) : j ? c(b[0], d) : r;
	  },
	  Mb = function (b) {
		return 1 === b.nodeType || 9 === b.nodeType || !+b.nodeType;
	  };
	B.uid = 1;
	B.prototype = {
	  cache: function (b) {
		var c = b[this.expando];
		return c || (c = {}, Mb(b) && (b.nodeType ? b[this.expando] = c : Object.defineProperty(b, this.expando, {
		  value: c,
		  configurable: !0
		}))), c;
	  },
	  set: function (b, c, d) {
		var g;
		b = this.cache(b);
		if ("string" == typeof c) b[q.camelCase(c)] = d;else for (g in c) b[q.camelCase(g)] = c[g];
		return b;
	  },
	  get: function (b, c) {
		return void 0 === c ? this.cache(b) : b[this.expando] && b[this.expando][q.camelCase(c)];
	  },
	  access: function (b, c, d) {
		return void 0 === c || c && "string" == typeof c && void 0 === d ? this.get(b, c) : (this.set(b, c, d), void 0 !== d ? d : c);
	  },
	  remove: function (b, c) {
		var d,
		  g = b[this.expando];
		if (void 0 !== g) {
		  if (void 0 !== c) {
			Array.isArray(c) ? c = c.map(q.camelCase) : (c = q.camelCase(c), c = c in g ? [c] : c.match(va) || []);
			for (d = c.length; d--;) delete g[c[d]];
		  }
		  (void 0 === c || q.isEmptyObject(g)) && (b.nodeType ? b[this.expando] = void 0 : delete b[this.expando]);
		}
	  },
	  hasData: function (b) {
		b = b[this.expando];
		return void 0 !== b && !q.isEmptyObject(b);
	  }
	};
	var U = new B(),
	  ra = new B(),
	  Kc = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
	  Jc = /[A-Z]/g;
	q.extend({
	  hasData: function (b) {
		return ra.hasData(b) || U.hasData(b);
	  },
	  data: function (b, c, d) {
		return ra.access(b, c, d);
	  },
	  removeData: function (b, c) {
		ra.remove(b, c);
	  },
	  _data: function (b, c, d) {
		return U.access(b, c, d);
	  },
	  _removeData: function (b, c) {
		U.remove(b, c);
	  }
	});
	q.fn.extend({
	  data: function (b, c) {
		var d,
		  g,
		  l,
		  r = this[0],
		  e = r && r.attributes;
		if (void 0 === b) {
		  if (this.length && (l = ra.get(r), 1 === r.nodeType && !U.get(r, "hasDataAttrs"))) {
			for (d = e.length; d--;) e[d] && (g = e[d].name, 0 === g.indexOf("data-") && (g = q.camelCase(g.slice(5)), C(r, g, l[g])));
			U.set(r, "hasDataAttrs", !0);
		  }
		  return l;
		}
		return "object" == typeof b ? this.each(function () {
		  ra.set(this, b);
		}) : Ka(this, function (c) {
		  var d;
		  if (r && void 0 === c) {
			if ((d = ra.get(r, b), void 0 !== d) || (d = C(r, b), void 0 !== d)) return d;
		  } else this.each(function () {
			ra.set(this, b, c);
		  });
		}, null, c, 1 < arguments.length, null, !0);
	  },
	  removeData: function (b) {
		return this.each(function () {
		  ra.remove(this, b);
		});
	  }
	});
	q.extend({
	  queue: function (b, c, d) {
		var g;
		if (b) return c = (c || "fx") + "queue", g = U.get(b, c), d && (!g || Array.isArray(d) ? g = U.access(b, c, q.makeArray(d)) : g.push(d)), g || [];
	  },
	  dequeue: function (b, c) {
		c = c || "fx";
		var d = q.queue(b, c),
		  g = d.length,
		  l = d.shift(),
		  r = q._queueHooks(b, c),
		  e = function () {
			q.dequeue(b, c);
		  };
		"inprogress" === l && (l = d.shift(), g--);
		l && ("fx" === c && d.unshift("inprogress"), delete r.stop, l.call(b, e, r));
		!g && r && r.empty.fire();
	  },
	  _queueHooks: function (b, c) {
		var d = c + "queueHooks";
		return U.get(b, d) || U.access(b, d, {
		  empty: q.Callbacks("once memory").add(function () {
			U.remove(b, [c + "queue", d]);
		  })
		});
	  }
	});
	q.fn.extend({
	  queue: function (b, c) {
		var d = 2;
		return "string" != typeof b && (c = b, b = "fx", d--), arguments.length < d ? q.queue(this[0], b) : void 0 === c ? this : this.each(function () {
		  var d = q.queue(this, b, c);
		  q._queueHooks(this, b);
		  "fx" === b && "inprogress" !== d[0] && q.dequeue(this, b);
		});
	  },
	  dequeue: function (b) {
		return this.each(function () {
		  q.dequeue(this, b);
		});
	  },
	  clearQueue: function (b) {
		return this.queue(b || "fx", []);
	  },
	  promise: function (b, c) {
		var d,
		  g = 1,
		  l = q.Deferred(),
		  r = this,
		  e = this.length,
		  f = function () {
			--g || l.resolveWith(r, [r]);
		  };
		"string" != typeof b && (c = b, b = void 0);
		for (b = b || "fx"; e--;) (d = U.get(r[e], b + "queueHooks")) && d.empty && (g++, d.empty.add(f));
		return f(), l.promise(c);
	  }
	});
	var pc = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
	  ob = RegExp("^(?:([+-])=|)(" + pc + ")([a-z%]*)$", "i"),
	  Ua = ["Top", "Right", "Bottom", "Left"],
	  Cb = function (b, c) {
		return b = c || b, "none" === b.style.display || "" === b.style.display && q.contains(b.ownerDocument, b) && "none" === q.css(b, "display");
	  },
	  qc = function (b, c, d, g) {
		var l,
		  r = {};
		for (l in c) r[l] = b.style[l], b.style[l] = c[l];
		d = d.apply(b, g || []);
		for (l in c) b.style[l] = r[l];
		return d;
	  },
	  $b = {};
	q.fn.extend({
	  show: function () {
		return F(this, !0);
	  },
	  hide: function () {
		return F(this);
	  },
	  toggle: function (b) {
		return "boolean" == typeof b ? b ? this.show() : this.hide() : this.each(function () {
		  Cb(this) ? q(this).show() : q(this).hide();
		});
	  }
	});
	var rc = /^(?:checkbox|radio)$/i,
	  ac = /<([a-z][^\/\0>\x20\t\r\n\f]+)/i,
	  bc = /^$|\/(?:java|ecma)script/i,
	  ua = {
		option: [1, "<select multiple='multiple'>", "</select>"],
		thead: [1, "<table>", "</table>"],
		col: [2, "<table><colgroup>", "</colgroup></table>"],
		tr: [2, "<table><tbody>", "</tbody></table>"],
		td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
		_default: [0, "", ""]
	  };
	ua.optgroup = ua.option;
	ua.tbody = ua.tfoot = ua.colgroup = ua.caption = ua.thead;
	ua.th = ua.td;
	var Lc = /<|&#?\w+;/,
	  Nb = Z.createDocumentFragment().appendChild(Z.createElement("div")),
	  Ob = Z.createElement("input");
	Ob.setAttribute("type", "radio");
	Ob.setAttribute("checked", "checked");
	Ob.setAttribute("name", "t");
	Nb.appendChild(Ob);
	fa.checkClone = Nb.cloneNode(!0).cloneNode(!0).lastChild.checked;
	Nb.innerHTML = "<textarea>x</textarea>";
	fa.noCloneChecked = !!Nb.cloneNode(!0).lastChild.defaultValue;
	!0;
	var Pb = Z.documentElement,
	  id = /^key/,
	  jd = /^(?:mouse|pointer|contextmenu|drag|drop)|click/,
	  sc = /^([^.]*)(?:\.(.+)|)/;
	q.event = {
	  global: {},
	  add: function (b, c, d, g, l) {
		var r, e, f, j, p, t, m, O, z, s;
		if (p = U.get(b)) {
		  d.handler && (r = d, d = r.handler, l = r.selector);
		  l && q.find.matchesSelector(Pb, l);
		  d.guid || (d.guid = q.guid++);
		  (j = p.events) || (j = p.events = {});
		  (e = p.handle) || (e = p.handle = function (c) {
			return "undefined" != typeof q && q.event.triggered !== c.type ? q.event.dispatch.apply(b, arguments) : void 0;
		  });
		  c = (c || "").match(va) || [""];
		  for (p = c.length; p--;) f = sc.exec(c[p]) || [], z = s = f[1], f = (f[2] || "").split(".").sort(), z && (m = q.event.special[z] || {}, z = (l ? m.delegateType : m.bindType) || z, m = q.event.special[z] || {}, t = q.extend({
			type: z,
			origType: s,
			data: g,
			handler: d,
			guid: d.guid,
			selector: l,
			needsContext: l && q.expr.match.needsContext.test(l),
			namespace: f.join(".")
		  }, r), (O = j[z]) || (O = j[z] = [], O.delegateCount = 0, m.setup && !1 !== m.setup.call(b, g, f, e) || b.addEventListener && b.addEventListener(z, e)), m.add && (m.add.call(b, t), t.handler.guid || (t.handler.guid = d.guid)), l ? O.splice(O.delegateCount++, 0, t) : O.push(t), q.event.global[z] = !0);
		}
	  },
	  remove: function (b, c, d, g, l) {
		var r,
		  e,
		  f,
		  j,
		  p,
		  t,
		  m,
		  O,
		  z,
		  s,
		  E,
		  X = U.hasData(b) && U.get(b);
		if (X && (j = X.events)) {
		  c = (c || "").match(va) || [""];
		  for (p = c.length; p--;) if (f = sc.exec(c[p]) || [], z = E = f[1], s = (f[2] || "").split(".").sort(), z) {
			m = q.event.special[z] || {};
			z = (g ? m.delegateType : m.bindType) || z;
			O = j[z] || [];
			f = f[2] && RegExp("(^|\\.)" + s.join("\\.(?:.*\\.|)") + "(\\.|$)");
			for (e = r = O.length; r--;) t = O[r], !l && E !== t.origType || d && d.guid !== t.guid || f && !f.test(t.namespace) || g && g !== t.selector && ("**" !== g || !t.selector) || (O.splice(r, 1), t.selector && O.delegateCount--, m.remove && m.remove.call(b, t));
			e && !O.length && (m.teardown && !1 !== m.teardown.call(b, s, X.handle) || q.removeEvent(b, z, X.handle), delete j[z]);
		  } else for (z in j) q.event.remove(b, z + c[p], d, g, !0);
		  q.isEmptyObject(j) && U.remove(b, "handle events");
		}
	  },
	  dispatch: function (b) {
		var c = q.event.fix(b),
		  d,
		  g,
		  l,
		  r,
		  e,
		  f,
		  j = Array(arguments.length);
		g = (U.get(this, "events") || {})[c.type] || [];
		var p = q.event.special[c.type] || {};
		j[0] = c;
		for (d = 1; d < arguments.length; d++) j[d] = arguments[d];
		if (c.delegateTarget = this, !p.preDispatch || !1 !== p.preDispatch.call(this, c)) {
		  f = q.event.handlers.call(this, c, g);
		  for (d = 0; (r = f[d++]) && !c.isPropagationStopped();) {
			c.currentTarget = r.elem;
			for (g = 0; (e = r.handlers[g++]) && !c.isImmediatePropagationStopped();) c.rnamespace && !c.rnamespace.test(e.namespace) || (c.handleObj = e, c.data = e.data, l = ((q.event.special[e.origType] || {}).handle || e.handler).apply(r.elem, j), void 0 !== l && !1 === (c.result = l) && (c.preventDefault(), c.stopPropagation()));
		  }
		  return p.postDispatch && p.postDispatch.call(this, c), c.result;
		}
	  },
	  handlers: function (b, c) {
		var d,
		  g,
		  l,
		  r,
		  e,
		  f = [],
		  j = c.delegateCount,
		  p = b.target;
		if (j && p.nodeType && !("click" === b.type && 1 <= b.button)) for (; p !== this; p = p.parentNode || this) if (1 === p.nodeType && ("click" !== b.type || !0 !== p.disabled)) {
		  r = [];
		  e = {};
		  for (d = 0; d < j; d++) g = c[d], l = g.selector + " ", void 0 === e[l] && (e[l] = g.needsContext ? -1 < q(l, this).index(p) : q.find(l, this, null, [p]).length), e[l] && r.push(g);
		  r.length && f.push({
			elem: p,
			handlers: r
		  });
		}
		return p = this, j < c.length && f.push({
		  elem: p,
		  handlers: c.slice(j)
		}), f;
	  },
	  addProp: function (b, c) {
		Object.defineProperty(q.Event.prototype, b, {
		  enumerable: !0,
		  configurable: !0,
		  get: q.isFunction(c) ? function () {
			if (this.originalEvent) return c(this.originalEvent);
		  } : function () {
			if (this.originalEvent) return this.originalEvent[b];
		  },
		  set: function (c) {
			Object.defineProperty(this, b, {
			  enumerable: !0,
			  configurable: !0,
			  writable: !0,
			  value: c
			});
		  }
		});
	  },
	  fix: function (b) {
		return b[q.expando] ? b : new q.Event(b);
	  },
	  special: {
		load: {
		  noBubble: !0
		},
		focus: {
		  trigger: function () {
			if (this !== P() && this.focus) return this.focus(), !1;
		  },
		  delegateType: "focusin"
		},
		blur: {
		  trigger: function () {
			if (this === P() && this.blur) return this.blur(), !1;
		  },
		  delegateType: "focusout"
		},
		click: {
		  trigger: function () {
			if ("checkbox" === this.type && this.click && f(this, "input")) return this.click(), !1;
		  },
		  _default: function (b) {
			return f(b.target, "a");
		  }
		},
		beforeunload: {
		  postDispatch: function (b) {
			void 0 !== b.result && b.originalEvent && (b.originalEvent.returnValue = b.result);
		  }
		}
	  }
	};
	q.removeEvent = function (b, c, d) {
	  b.removeEventListener && b.removeEventListener(c, d);
	};
	q.Event = function (b, c) {
	  return this instanceof q.Event ? (b && b.type ? (this.originalEvent = b, this.type = b.type, this.isDefaultPrevented = b.defaultPrevented || void 0 === b.defaultPrevented && !1 === b.returnValue ? M : N, this.target = b.target && 3 === b.target.nodeType ? b.target.parentNode : b.target, this.currentTarget = b.currentTarget, this.relatedTarget = b.relatedTarget) : this.type = b, c && q.extend(this, c), this.timeStamp = b && b.timeStamp || q.now(), void (this[q.expando] = !0)) : new q.Event(b, c);
	};
	q.Event.prototype = {
	  constructor: q.Event,
	  isDefaultPrevented: N,
	  isPropagationStopped: N,
	  isImmediatePropagationStopped: N,
	  isSimulated: !1,
	  preventDefault: function () {
		var b = this.originalEvent;
		this.isDefaultPrevented = M;
		b && !this.isSimulated && b.preventDefault();
	  },
	  stopPropagation: function () {
		var b = this.originalEvent;
		this.isPropagationStopped = M;
		b && !this.isSimulated && b.stopPropagation();
	  },
	  stopImmediatePropagation: function () {
		var b = this.originalEvent;
		this.isImmediatePropagationStopped = M;
		b && !this.isSimulated && b.stopImmediatePropagation();
		this.stopPropagation();
	  }
	};
	q.each({
	  altKey: !0,
	  bubbles: !0,
	  cancelable: !0,
	  changedTouches: !0,
	  ctrlKey: !0,
	  detail: !0,
	  eventPhase: !0,
	  metaKey: !0,
	  pageX: !0,
	  pageY: !0,
	  shiftKey: !0,
	  view: !0,
	  "char": !0,
	  charCode: !0,
	  key: !0,
	  keyCode: !0,
	  button: !0,
	  buttons: !0,
	  clientX: !0,
	  clientY: !0,
	  offsetX: !0,
	  offsetY: !0,
	  pointerId: !0,
	  pointerType: !0,
	  screenX: !0,
	  screenY: !0,
	  targetTouches: !0,
	  toElement: !0,
	  touches: !0,
	  which: function (b) {
		var c = b.button;
		return null == b.which && id.test(b.type) ? null != b.charCode ? b.charCode : b.keyCode : !b.which && void 0 !== c && jd.test(b.type) ? 1 & c ? 1 : 2 & c ? 3 : 4 & c ? 2 : 0 : b.which;
	  }
	}, q.event.addProp);
	q.each({
	  mouseenter: "mouseover",
	  mouseleave: "mouseout",
	  pointerenter: "pointerover",
	  pointerleave: "pointerout"
	}, function (b, c) {
	  q.event.special[b] = {
		delegateType: c,
		bindType: c,
		handle: function (b) {
		  var d,
			g = b.relatedTarget,
			l = b.handleObj;
		  return g && (g === this || q.contains(this, g)) || (b.type = l.origType, d = l.handler.apply(this, arguments), b.type = c), d;
		}
	  };
	});
	q.fn.extend({
	  on: function (b, c, d, g) {
		return S(this, b, c, d, g);
	  },
	  one: function (b, c, d, g) {
		return S(this, b, c, d, g, 1);
	  },
	  off: function (b, c, d) {
		var g, l;
		if (b && b.preventDefault && b.handleObj) return g = b.handleObj, q(b.delegateTarget).off(g.namespace ? g.origType + "." + g.namespace : g.origType, g.selector, g.handler), this;
		if ("object" == typeof b) {
		  for (l in b) this.off(l, c, b[l]);
		  return this;
		}
		return !1 !== c && "function" != typeof c || (d = c, c = void 0), !1 === d && (d = N), this.each(function () {
		  q.event.remove(this, b, d, c);
		});
	  }
	});
	var kd = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,
	  ld = /<script|<style|<link/i,
	  Nc = /checked\s*(?:[^=]|=\s*.checked.)/i,
	  Mc = /^true\/(.*)/,
	  Pc = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
	q.extend({
	  htmlPrefilter: function (b) {
		return b.replace(kd, "<$1></$2>");
	  },
	  clone: function (b, c, d) {
		var g,
		  l,
		  r,
		  e,
		  f = b.cloneNode(!0),
		  p = q.contains(b.ownerDocument, b);
		if (!fa.noCloneChecked && !(1 !== b.nodeType && 11 !== b.nodeType || q.isXMLDoc(b))) {
		  e = G(f);
		  r = G(b);
		  g = 0;
		  for (l = r.length; g < l; g++) {
			var j = r[g],
			  t = e[g],
			  m = t.nodeName.toLowerCase();
			"input" === m && rc.test(j.type) ? t.checked = j.checked : "input" !== m && "textarea" !== m || (t.defaultValue = j.defaultValue);
		  }
		}
		if (c) if (d) {
		  r = r || G(b);
		  e = e || G(f);
		  g = 0;
		  for (l = r.length; g < l; g++) R(r[g], e[g]);
		} else R(b, f);
		return e = G(f, "script"), 0 < e.length && u(e, !p && G(b, "script")), f;
	  },
	  cleanData: function (b) {
		for (var c, d, g, l = q.event.special, r = 0; void 0 !== (d = b[r]); r++) if (Mb(d)) {
		  if (c = d[U.expando]) {
			if (c.events) for (g in c.events) l[g] ? q.event.remove(d, g) : q.removeEvent(d, g, c.handle);
			d[U.expando] = void 0;
		  }
		  d[ra.expando] && (d[ra.expando] = void 0);
		}
	  }
	});
	q.fn.extend({
	  detach: function (b) {
		return W(this, b, !0);
	  },
	  remove: function (b) {
		return W(this, b);
	  },
	  text: function (b) {
		return Ka(this, function (b) {
		  return void 0 === b ? q.text(this) : this.empty().each(function () {
			1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || (this.textContent = b);
		  });
		}, null, b, arguments.length);
	  },
	  append: function () {
		return ca(this, arguments, function (b) {
		  (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) && K(this, b).appendChild(b);
		});
	  },
	  prepend: function () {
		return ca(this, arguments, function (b) {
		  if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) {
			var c = K(this, b);
			c.insertBefore(b, c.firstChild);
		  }
		});
	  },
	  before: function () {
		return ca(this, arguments, function (b) {
		  this.parentNode && this.parentNode.insertBefore(b, this);
		});
	  },
	  after: function () {
		return ca(this, arguments, function (b) {
		  this.parentNode && this.parentNode.insertBefore(b, this.nextSibling);
		});
	  },
	  empty: function () {
		for (var b, c = 0; null != (b = this[c]); c++) 1 === b.nodeType && (q.cleanData(G(b, !1)), b.textContent = "");
		return this;
	  },
	  clone: function (b, c) {
		return b = null != b && b, c = null == c ? b : c, this.map(function () {
		  return q.clone(this, b, c);
		});
	  },
	  html: function (b) {
		return Ka(this, function (b) {
		  var c = this[0] || {},
			d = 0,
			g = this.length;
		  if (void 0 === b && 1 === c.nodeType) return c.innerHTML;
		  if ("string" == typeof b && !ld.test(b) && !ua[(ac.exec(b) || ["", ""])[1].toLowerCase()]) {
			b = q.htmlPrefilter(b);
			try {
			  for (; d < g; d++) c = this[d] || {}, 1 === c.nodeType && (q.cleanData(G(c, !1)), c.innerHTML = b);
			  c = 0;
			} catch (l) {}
		  }
		  c && this.empty().append(b);
		}, null, b, arguments.length);
	  },
	  replaceWith: function () {
		var b = [];
		return ca(this, arguments, function (c) {
		  var d = this.parentNode;
		  0 > q.inArray(this, b) && (q.cleanData(G(this)), d && d.replaceChild(c, this));
		}, b);
	  }
	});
	q.each({
	  appendTo: "append",
	  prependTo: "prepend",
	  insertBefore: "before",
	  insertAfter: "after",
	  replaceAll: "replaceWith"
	}, function (b, c) {
	  q.fn[b] = function (b) {
		for (var d = [], g = q(b), l = g.length - 1, r = 0; r <= l; r++) b = r === l ? this : this.clone(!0), q(g[r])[c](b), eb.apply(d, b.get());
		return this.pushStack(d);
	  };
	});
	var cc = /^margin/,
	  Sb = RegExp("^(" + pc + ")(?!px)[a-z%]+$", "i"),
	  Db = function (c) {
		var d = c.ownerDocument.defaultView;
		return d && d.opener || (d = b), d.getComputedStyle(c);
	  },
	  Rb = function () {
		if (Da) {
		  Da.style.cssText = "box-sizing:border-box;position:relative;display:block;margin:auto;border:1px;padding:1px;top:1%;width:50%";
		  Da.innerHTML = "";
		  Pb.appendChild(Qb);
		  var c = b.getComputedStyle(Da);
		  tc = "1%" !== c.top;
		  uc = "2px" === c.marginLeft;
		  vc = "4px" === c.width;
		  Da.style.marginRight = "50%";
		  wc = "4px" === c.marginRight;
		  Pb.removeChild(Qb);
		  Da = null;
		}
	  },
	  tc,
	  vc,
	  wc,
	  uc,
	  Qb = Z.createElement("div"),
	  Da = Z.createElement("div");
	Da.style && (Da.style.backgroundClip = "content-box", Da.cloneNode(!0).style.backgroundClip = "", fa.clearCloneStyle = "content-box" === Da.style.backgroundClip, Qb.style.cssText = "border:0;width:8px;height:0;top:0;left:-9999px;padding:0;margin-top:1px;position:absolute", Qb.appendChild(Da), q.extend(fa, {
	  pixelPosition: function () {
		return Rb(), tc;
	  },
	  boxSizingReliable: function () {
		return Rb(), vc;
	  },
	  pixelMarginRight: function () {
		return Rb(), wc;
	  },
	  reliableMarginLeft: function () {
		return Rb(), uc;
	  }
	}));
	!0;
	var md = /^(none|table(?!-c[ea]).+)/,
	  xc = /^--/,
	  nd = {
		position: "absolute",
		visibility: "hidden",
		display: "block"
	  },
	  yc = {
		letterSpacing: "0",
		fontWeight: "400"
	  },
	  ec = ["Webkit", "Moz", "ms"],
	  dc = Z.createElement("div").style;
	q.extend({
	  cssHooks: {
		opacity: {
		  get: function (b, c) {
			if (c) {
			  var d = t(b, "opacity");
			  return "" === d ? "1" : d;
			}
		  }
		}
	  },
	  cssNumber: {
		animationIterationCount: !0,
		columnCount: !0,
		fillOpacity: !0,
		flexGrow: !0,
		flexShrink: !0,
		fontWeight: !0,
		lineHeight: !0,
		opacity: !0,
		order: !0,
		orphans: !0,
		widows: !0,
		zIndex: !0,
		zoom: !0
	  },
	  cssProps: {
		"float": "cssFloat"
	  },
	  style: function (b, c, d, g) {
		if (b && 3 !== b.nodeType && 8 !== b.nodeType && b.style) {
		  var l,
			r,
			e,
			f = q.camelCase(c),
			p = xc.test(c),
			j = b.style;
		  return p || (c = I(f)), e = q.cssHooks[c] || q.cssHooks[f], void 0 === d ? e && "get" in e && void 0 !== (l = e.get(b, !1, g)) ? l : j[c] : (r = typeof d, "string" === r && (l = ob.exec(d)) && l[1] && (d = D(b, c, l), r = "number"), null != d && d === d && ("number" === r && (d += l && l[3] || (q.cssNumber[f] ? "" : "px")), fa.clearCloneStyle || "" !== d || 0 !== c.indexOf("background") || (j[c] = "inherit"), e && "set" in e && void 0 === (d = e.set(b, d, g)) || (p ? j.setProperty(c, d) : j[c] = d)), void 0);
		}
	  },
	  css: function (b, c, d, g) {
		var l,
		  r,
		  e,
		  f = q.camelCase(c);
		return xc.test(c) || (c = I(f)), e = q.cssHooks[c] || q.cssHooks[f], e && "get" in e && (l = e.get(b, !0, d)), void 0 === l && (l = t(b, c, g)), "normal" === l && c in yc && (l = yc[c]), "" === d || d ? (r = parseFloat(l), !0 === d || isFinite(r) ? r || 0 : l) : l;
	  }
	});
	q.each(["height", "width"], function (b, c) {
	  q.cssHooks[c] = {
		get: function (b, d, g) {
		  if (d) return !md.test(q.css(b, "display")) || b.getClientRects().length && b.getBoundingClientRect().width ? ba(b, c, g) : qc(b, nd, function () {
			return ba(b, c, g);
		  });
		},
		set: function (b, d, g) {
		  var l,
			r = g && Db(b);
		  g = g && J(b, c, g, "border-box" === q.css(b, "boxSizing", !1, r), r);
		  return g && (l = ob.exec(d)) && "px" !== (l[3] || "px") && (b.style[c] = d, d = q.css(b, c)), E(b, d, g);
		}
	  };
	});
	q.cssHooks.marginLeft = z(fa.reliableMarginLeft, function (b, c) {
	  if (c) return (parseFloat(t(b, "marginLeft")) || b.getBoundingClientRect().left - qc(b, {
		marginLeft: 0
	  }, function () {
		return b.getBoundingClientRect().left;
	  })) + "px";
	});
	q.each({
	  margin: "",
	  padding: "",
	  border: "Width"
	}, function (b, c) {
	  q.cssHooks[b + c] = {
		expand: function (d) {
		  var g = 0,
			l = {};
		  for (d = "string" == typeof d ? d.split(" ") : [d]; 4 > g; g++) l[b + Ua[g] + c] = d[g] || d[g - 2] || d[0];
		  return l;
		}
	  };
	  cc.test(b) || (q.cssHooks[b + c].set = E);
	});
	q.fn.extend({
	  css: function (b, c) {
		return Ka(this, function (b, c, d) {
		  var g,
			l = {},
			r = 0;
		  if (Array.isArray(c)) {
			d = Db(b);
			for (g = c.length; r < g; r++) l[c[r]] = q.css(b, c[r], !1, d);
			return l;
		  }
		  return void 0 !== d ? q.style(b, c, d) : q.css(b, c);
		}, b, c, 1 < arguments.length);
	  }
	});
	q.Tween = T;
	T.prototype = {
	  constructor: T,
	  init: function (b, c, d, g, l, r) {
		this.elem = b;
		this.prop = d;
		this.easing = l || q.easing._default;
		this.options = c;
		this.start = this.now = this.cur();
		this.end = g;
		this.unit = r || (q.cssNumber[d] ? "" : "px");
	  },
	  cur: function () {
		var b = T.propHooks[this.prop];
		return b && b.get ? b.get(this) : T.propHooks._default.get(this);
	  },
	  run: function (b) {
		var c,
		  d = T.propHooks[this.prop];
		return this.options.duration ? this.pos = c = q.easing[this.easing](b, this.options.duration * b, 0, 1, this.options.duration) : this.pos = c = b, this.now = (this.end - this.start) * c + this.start, this.options.step && this.options.step.call(this.elem, this.now, this), d && d.set ? d.set(this) : T.propHooks._default.set(this), this;
	  }
	};
	T.prototype.init.prototype = T.prototype;
	T.propHooks = {
	  _default: {
		get: function (b) {
		  var c;
		  return 1 !== b.elem.nodeType || null != b.elem[b.prop] && null == b.elem.style[b.prop] ? b.elem[b.prop] : (c = q.css(b.elem, b.prop, ""), c && "auto" !== c ? c : 0);
		},
		set: function (b) {
		  q.fx.step[b.prop] ? q.fx.step[b.prop](b) : 1 !== b.elem.nodeType || null == b.elem.style[q.cssProps[b.prop]] && !q.cssHooks[b.prop] ? b.elem[b.prop] = b.now : q.style(b.elem, b.prop, b.now + b.unit);
		}
	  }
	};
	T.propHooks.scrollTop = T.propHooks.scrollLeft = {
	  set: function (b) {
		b.elem.nodeType && b.elem.parentNode && (b.elem[b.prop] = b.now);
	  }
	};
	q.easing = {
	  linear: function (b) {
		return b;
	  },
	  swing: function (b) {
		return 0.5 - Math.cos(b * Math.PI) / 2;
	  },
	  _default: "swing"
	};
	q.fx = T.prototype.init;
	q.fx.step = {};
	var db,
	  Eb,
	  od = /^(?:toggle|show|hide)$/,
	  pd = /queueHooks$/;
	q.Animation = q.extend(O, {
	  tweeners: {
		"*": [function (b, c) {
		  var d = this.createTween(b, c);
		  return D(d.elem, b, ob.exec(c), d), d;
		}]
	  },
	  tweener: function (b, c) {
		q.isFunction(b) ? (c = b, b = ["*"]) : b = b.match(va);
		for (var d, g = 0, l = b.length; g < l; g++) d = b[g], O.tweeners[d] = O.tweeners[d] || [], O.tweeners[d].unshift(c);
	  },
	  prefilters: [function (b, c, d) {
		var g,
		  l,
		  e,
		  f,
		  p,
		  j,
		  t,
		  m,
		  O = "width" in c || "height" in c,
		  z = this,
		  s = {},
		  E = b.style,
		  X = b.nodeType && Cb(b),
		  L = U.get(b, "fxshow");
		d.queue || (f = q._queueHooks(b, "fx"), null == f.unqueued && (f.unqueued = 0, p = f.empty.fire, f.empty.fire = function () {
		  f.unqueued || p();
		}), f.unqueued++, z.always(function () {
		  z.always(function () {
			f.unqueued--;
			q.queue(b, "fx").length || f.empty.fire();
		  });
		}));
		for (g in c) if (l = c[g], od.test(l)) {
		  if (delete c[g], e = e || "toggle" === l, l === (X ? "hide" : "show")) {
			if ("show" !== l || !L || void 0 === L[g]) continue;
			X = !0;
		  }
		  s[g] = L && L[g] || q.style(b, g);
		}
		if (j = !q.isEmptyObject(c), j || !q.isEmptyObject(s)) for (g in O && 1 === b.nodeType && (d.overflow = [E.overflow, E.overflowX, E.overflowY], t = L && L.display, null == t && (t = U.get(b, "display")), m = q.css(b, "display"), "none" === m && (t ? m = t : (F([b], !0), t = b.style.display || t, m = q.css(b, "display"), F([b]))), ("inline" === m || "inline-block" === m && null != t) && "none" === q.css(b, "float") && (j || (z.done(function () {
		  E.display = t;
		}), null == t && (m = E.display, t = "none" === m ? "" : m)), E.display = "inline-block")), d.overflow && (E.overflow = "hidden", z.always(function () {
		  E.overflow = d.overflow[0];
		  E.overflowX = d.overflow[1];
		  E.overflowY = d.overflow[2];
		})), j = !1, s) j || (L ? "hidden" in L && (X = L.hidden) : L = U.access(b, "fxshow", {
		  display: t
		}), e && (L.hidden = !X), X && F([b], !0), z.done(function () {
		  X || F([b]);
		  U.remove(b, "fxshow");
		  for (g in s) q.style(b, g, s[g]);
		})), j = r(X ? L[g] : 0, g, z), g in L || (L[g] = j.start, X && (j.end = j.start, j.start = 0));
	  }],
	  prefilter: function (b, c) {
		c ? O.prefilters.unshift(b) : O.prefilters.push(b);
	  }
	});
	q.speed = function (b, c, d) {
	  var g = b && "object" == typeof b ? q.extend({}, b) : {
		complete: d || !d && c || q.isFunction(b) && b,
		duration: b,
		easing: d && c || c && !q.isFunction(c) && c
	  };
	  return q.fx.off ? g.duration = 0 : "number" != typeof g.duration && (g.duration in q.fx.speeds ? g.duration = q.fx.speeds[g.duration] : g.duration = q.fx.speeds._default), null != g.queue && !0 !== g.queue || (g.queue = "fx"), g.old = g.complete, g.complete = function () {
		q.isFunction(g.old) && g.old.call(this);
		g.queue && q.dequeue(this, g.queue);
	  }, g;
	};
	q.fn.extend({
	  fadeTo: function (b, c, d, g) {
		return this.filter(Cb).css("opacity", 0).show().end().animate({
		  opacity: c
		}, b, d, g);
	  },
	  animate: function (b, c, d, g) {
		var l = q.isEmptyObject(b),
		  r = q.speed(c, d, g);
		c = function () {
		  var c = O(this, q.extend({}, b), r);
		  (l || U.get(this, "finish")) && c.stop(!0);
		};
		return c.finish = c, l || !1 === r.queue ? this.each(c) : this.queue(r.queue, c);
	  },
	  stop: function (b, c, d) {
		var g = function (b) {
		  var c = b.stop;
		  delete b.stop;
		  c(d);
		};
		return "string" != typeof b && (d = c, c = b, b = void 0), c && !1 !== b && this.queue(b || "fx", []), this.each(function () {
		  var c = !0,
			l = null != b && b + "queueHooks",
			r = q.timers,
			e = U.get(this);
		  if (l) e[l] && e[l].stop && g(e[l]);else for (l in e) e[l] && e[l].stop && pd.test(l) && g(e[l]);
		  for (l = r.length; l--;) r[l].elem !== this || null != b && r[l].queue !== b || (r[l].anim.stop(d), c = !1, r.splice(l, 1));
		  !c && d || q.dequeue(this, b);
		});
	  },
	  finish: function (b) {
		return !1 !== b && (b = b || "fx"), this.each(function () {
		  var c,
			d = U.get(this),
			g = d[b + "queue"];
		  c = d[b + "queueHooks"];
		  var l = q.timers,
			r = g ? g.length : 0;
		  d.finish = !0;
		  q.queue(this, b, []);
		  c && c.stop && c.stop.call(this, !0);
		  for (c = l.length; c--;) l[c].elem === this && l[c].queue === b && (l[c].anim.stop(!0), l.splice(c, 1));
		  for (c = 0; c < r; c++) g[c] && g[c].finish && g[c].finish.call(this);
		  delete d.finish;
		});
	  }
	});
	q.each(["toggle", "show", "hide"], function (b, c) {
	  var d = q.fn[c];
	  q.fn[c] = function (b, g, l) {
		return null == b || "boolean" == typeof b ? d.apply(this, arguments) : this.animate(L(c, !0), b, g, l);
	  };
	});
	q.each({
	  slideDown: L("show"),
	  slideUp: L("hide"),
	  slideToggle: L("toggle"),
	  fadeIn: {
		opacity: "show"
	  },
	  fadeOut: {
		opacity: "hide"
	  },
	  fadeToggle: {
		opacity: "toggle"
	  }
	}, function (b, c) {
	  q.fn[b] = function (b, d, g) {
		return this.animate(c, b, d, g);
	  };
	});
	q.timers = [];
	q.fx.tick = function () {
	  var b,
		c = 0,
		d = q.timers;
	  for (db = q.now(); c < d.length; c++) b = d[c], b() || d[c] !== b || d.splice(c--, 1);
	  d.length || q.fx.stop();
	  db = void 0;
	};
	q.fx.timer = function (b) {
	  q.timers.push(b);
	  q.fx.start();
	};
	q.fx.interval = 13;
	q.fx.start = function () {
	  Eb || (Eb = !0, l());
	};
	q.fx.stop = function () {
	  Eb = null;
	};
	q.fx.speeds = {
	  slow: 600,
	  fast: 200,
	  _default: 400
	};
	q.fn.delay = function (c, d) {
	  return c = q.fx ? q.fx.speeds[c] || c : c, d = d || "fx", this.queue(d, function (d, g) {
		var l = b.setTimeout(d, c);
		g.stop = function () {
		  b.clearTimeout(l);
		};
	  });
	};
	var nb = Z.createElement("input"),
	  qd = Z.createElement("select").appendChild(Z.createElement("option"));
	nb.type = "checkbox";
	fa.checkOn = "" !== nb.value;
	fa.optSelected = qd.selected;
	nb = Z.createElement("input");
	nb.value = "t";
	nb.type = "radio";
	fa.radioValue = "t" === nb.value;
	var zc,
	  zb = q.expr.attrHandle;
	q.fn.extend({
	  attr: function (b, c) {
		return Ka(this, q.attr, b, c, 1 < arguments.length);
	  },
	  removeAttr: function (b) {
		return this.each(function () {
		  q.removeAttr(this, b);
		});
	  }
	});
	q.extend({
	  attr: function (b, c, d) {
		var g,
		  l,
		  r = b.nodeType;
		if (3 !== r && 8 !== r && 2 !== r) return "undefined" == typeof b.getAttribute ? q.prop(b, c, d) : (1 === r && q.isXMLDoc(b) || (l = q.attrHooks[c.toLowerCase()] || (q.expr.match.bool.test(c) ? zc : void 0)), void 0 !== d ? null === d ? void q.removeAttr(b, c) : l && "set" in l && void 0 !== (g = l.set(b, d, c)) ? g : (b.setAttribute(c, d + ""), d) : l && "get" in l && null !== (g = l.get(b, c)) ? g : (g = q.find.attr(b, c), null == g ? void 0 : g));
	  },
	  attrHooks: {
		type: {
		  set: function (b, c) {
			if (!fa.radioValue && "radio" === c && f(b, "input")) {
			  var d = b.value;
			  return b.setAttribute("type", c), d && (b.value = d), c;
			}
		  }
		}
	  },
	  removeAttr: function (b, c) {
		var d,
		  g = 0,
		  l = c && c.match(va);
		if (l && 1 === b.nodeType) for (; d = l[g++];) b.removeAttribute(d);
	  }
	});
	zc = {
	  set: function (b, c, d) {
		return !1 === c ? q.removeAttr(b, d) : b.setAttribute(d, d), d;
	  }
	};
	q.each(q.expr.match.bool.source.match(/\w+/g), function (b, c) {
	  var d = zb[c] || q.find.attr;
	  zb[c] = function (b, c, g) {
		var l,
		  r,
		  e = c.toLowerCase();
		return g || (r = zb[e], zb[e] = l, l = null != d(b, c, g) ? e : null, zb[e] = r), l;
	  };
	});
	var rd = /^(?:input|select|textarea|button)$/i,
	  sd = /^(?:a|area)$/i;
	q.fn.extend({
	  prop: function (b, c) {
		return Ka(this, q.prop, b, c, 1 < arguments.length);
	  },
	  removeProp: function (b) {
		return this.each(function () {
		  delete this[q.propFix[b] || b];
		});
	  }
	});
	q.extend({
	  prop: function (b, c, d) {
		var g,
		  l,
		  r = b.nodeType;
		if (3 !== r && 8 !== r && 2 !== r) return 1 === r && q.isXMLDoc(b) || (c = q.propFix[c] || c, l = q.propHooks[c]), void 0 !== d ? l && "set" in l && void 0 !== (g = l.set(b, d, c)) ? g : b[c] = d : l && "get" in l && null !== (g = l.get(b, c)) ? g : b[c];
	  },
	  propHooks: {
		tabIndex: {
		  get: function (b) {
			var c = q.find.attr(b, "tabindex");
			return c ? parseInt(c, 10) : rd.test(b.nodeName) || sd.test(b.nodeName) && b.href ? 0 : -1;
		  }
		}
	  },
	  propFix: {
		"for": "htmlFor",
		"class": "className"
	  }
	});
	fa.optSelected || (q.propHooks.selected = {
	  get: function (b) {
		b = b.parentNode;
		return b && b.parentNode && b.parentNode.selectedIndex, null;
	  },
	  set: function (b) {
		b = b.parentNode;
		b && (b.selectedIndex, b.parentNode && b.parentNode.selectedIndex);
	  }
	});
	q.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "), function () {
	  q.propFix[this.toLowerCase()] = this;
	});
	q.fn.extend({
	  addClass: function (b) {
		var c,
		  d,
		  g,
		  l,
		  r,
		  e,
		  f = 0;
		if (q.isFunction(b)) return this.each(function (c) {
		  q(this).addClass(b.call(this, c, ia(this)));
		});
		if ("string" == typeof b && b) for (c = b.match(va) || []; d = this[f++];) if (l = ia(d), g = 1 === d.nodeType && " " + X(l) + " ") {
		  for (e = 0; r = c[e++];) 0 > g.indexOf(" " + r + " ") && (g += r + " ");
		  g = X(g);
		  l !== g && d.setAttribute("class", g);
		}
		return this;
	  },
	  removeClass: function (b) {
		var c,
		  d,
		  g,
		  l,
		  r,
		  e,
		  f = 0;
		if (q.isFunction(b)) return this.each(function (c) {
		  q(this).removeClass(b.call(this, c, ia(this)));
		});
		if (!arguments.length) return this.attr("class", "");
		if ("string" == typeof b && b) for (c = b.match(va) || []; d = this[f++];) if (l = ia(d), g = 1 === d.nodeType && " " + X(l) + " ") {
		  for (e = 0; r = c[e++];) for (; -1 < g.indexOf(" " + r + " ");) g = g.replace(" " + r + " ", " ");
		  g = X(g);
		  l !== g && d.setAttribute("class", g);
		}
		return this;
	  },
	  toggleClass: function (b, c) {
		var d = typeof b;
		return "boolean" == typeof c && "string" === d ? c ? this.addClass(b) : this.removeClass(b) : q.isFunction(b) ? this.each(function (d) {
		  q(this).toggleClass(b.call(this, d, ia(this), c), c);
		}) : this.each(function () {
		  var c, g, l, r;
		  if ("string" === d) {
			g = 0;
			l = q(this);
			for (r = b.match(va) || []; c = r[g++];) l.hasClass(c) ? l.removeClass(c) : l.addClass(c);
		  } else void 0 !== b && "boolean" !== d || (c = ia(this), c && U.set(this, "__className__", c), this.setAttribute && this.setAttribute("class", c || !1 === b ? "" : U.get(this, "__className__") || ""));
		});
	  },
	  hasClass: function (b) {
		var c,
		  d = 0;
		for (b = " " + b + " "; c = this[d++];) if (1 === c.nodeType && -1 < (" " + X(ia(c)) + " ").indexOf(b)) return !0;
		return !1;
	  }
	});
	var td = /\r/g;
	q.fn.extend({
	  val: function (b) {
		var c,
		  d,
		  g,
		  l = this[0];
		if (arguments.length) return g = q.isFunction(b), this.each(function (d) {
		  var l;
		  1 === this.nodeType && (l = g ? b.call(this, d, q(this).val()) : b, null == l ? l = "" : "number" == typeof l ? l += "" : Array.isArray(l) && (l = q.map(l, function (b) {
			return null == b ? "" : b + "";
		  })), c = q.valHooks[this.type] || q.valHooks[this.nodeName.toLowerCase()], c && "set" in c && void 0 !== c.set(this, l, "value") || (this.value = l));
		});
		if (l) return c = q.valHooks[l.type] || q.valHooks[l.nodeName.toLowerCase()], c && "get" in c && void 0 !== (d = c.get(l, "value")) ? d : (d = l.value, "string" == typeof d ? d.replace(td, "") : null == d ? "" : d);
	  }
	});
	q.extend({
	  valHooks: {
		option: {
		  get: function (b) {
			var c = q.find.attr(b, "value");
			return null != c ? c : X(q.text(b));
		  }
		},
		select: {
		  get: function (b) {
			var c,
			  d,
			  g = b.options,
			  l = b.selectedIndex,
			  r = "select-one" === b.type,
			  e = r ? null : [],
			  j = r ? l + 1 : g.length;
			for (d = 0 > l ? j : r ? l : 0; d < j; d++) if (c = g[d], (c.selected || d === l) && !c.disabled && (!c.parentNode.disabled || !f(c.parentNode, "optgroup"))) {
			  if (b = q(c).val(), r) return b;
			  e.push(b);
			}
			return e;
		  },
		  set: function (b, c) {
			for (var d, g, l = b.options, r = q.makeArray(c), e = l.length; e--;) g = l[e], (g.selected = -1 < q.inArray(q.valHooks.option.get(g), r)) && (d = !0);
			return d || (b.selectedIndex = -1), r;
		  }
		}
	  }
	});
	q.each(["radio", "checkbox"], function () {
	  q.valHooks[this] = {
		set: function (b, c) {
		  if (Array.isArray(c)) return b.checked = -1 < q.inArray(q(b).val(), c);
		}
	  };
	  fa.checkOn || (q.valHooks[this].get = function (b) {
		return null === b.getAttribute("value") ? "on" : b.value;
	  });
	});
	var Ac = /^(?:focusinfocus|focusoutblur)$/;
	q.extend(q.event, {
	  trigger: function (c, d, g, l) {
		var r,
		  e,
		  f,
		  j,
		  p,
		  t,
		  m,
		  O = [g || Z],
		  z = Na.call(c, "type") ? c.type : c;
		r = Na.call(c, "namespace") ? c.namespace.split(".") : [];
		if (e = f = g = g || Z, 3 !== g.nodeType && 8 !== g.nodeType && !Ac.test(z + q.event.triggered) && (-1 < z.indexOf(".") && (r = z.split("."), z = r.shift(), r.sort()), p = 0 > z.indexOf(":") && "on" + z, c = c[q.expando] ? c : new q.Event(z, "object" == typeof c && c), c.isTrigger = l ? 2 : 3, c.namespace = r.join("."), c.rnamespace = c.namespace ? RegExp("(^|\\.)" + r.join("\\.(?:.*\\.|)") + "(\\.|$)") : null, c.result = void 0, c.target || (c.target = g), d = null == d ? [c] : q.makeArray(d, [c]), m = q.event.special[z] || {}, l || !m.trigger || !1 !== m.trigger.apply(g, d))) {
		  if (!l && !m.noBubble && !q.isWindow(g)) {
			j = m.delegateType || z;
			for (Ac.test(j + z) || (e = e.parentNode); e; e = e.parentNode) O.push(e), f = e;
			f === (g.ownerDocument || Z) && O.push(f.defaultView || f.parentWindow || b);
		  }
		  for (r = 0; (e = O[r++]) && !c.isPropagationStopped();) c.type = 1 < r ? j : m.bindType || z, (t = (U.get(e, "events") || {})[c.type] && U.get(e, "handle")) && t.apply(e, d), (t = p && e[p]) && t.apply && Mb(e) && (c.result = t.apply(e, d), !1 === c.result && c.preventDefault());
		  return c.type = z, l || c.isDefaultPrevented() || m._default && !1 !== m._default.apply(O.pop(), d) || !Mb(g) || p && q.isFunction(g[z]) && !q.isWindow(g) && (f = g[p], f && (g[p] = null), q.event.triggered = z, g[z](), q.event.triggered = void 0, f && (g[p] = f)), c.result;
		}
	  },
	  simulate: function (b, c, d) {
		b = q.extend(new q.Event(), d, {
		  type: b,
		  isSimulated: !0
		});
		q.event.trigger(b, null, c);
	  }
	});
	q.fn.extend({
	  trigger: function (b, c) {
		return this.each(function () {
		  q.event.trigger(b, c, this);
		});
	  },
	  triggerHandler: function (b, c) {
		var d = this[0];
		if (d) return q.event.trigger(b, c, d, !0);
	  }
	});
	q.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), function (b, c) {
	  q.fn[c] = function (b, d) {
		return 0 < arguments.length ? this.on(c, null, b, d) : this.trigger(c);
	  };
	});
	q.fn.extend({
	  hover: function (b, c) {
		return this.mouseenter(b).mouseleave(c || b);
	  }
	});
	fa.focusin = "onfocusin" in b;
	fa.focusin || q.each({
	  focus: "focusin",
	  blur: "focusout"
	}, function (b, c) {
	  var d = function (b) {
		q.event.simulate(c, b.target, q.event.fix(b));
	  };
	  q.event.special[c] = {
		setup: function () {
		  var g = this.ownerDocument || this,
			l = U.access(g, c);
		  l || g.addEventListener(b, d, !0);
		  U.access(g, c, (l || 0) + 1);
		},
		teardown: function () {
		  var g = this.ownerDocument || this,
			l = U.access(g, c) - 1;
		  l ? U.access(g, c, l) : (g.removeEventListener(b, d, !0), U.remove(g, c));
		}
	  };
	});
	var Ab = b.location,
	  Bc = q.now(),
	  Xb = /\?/;
	q.parseXML = function (c) {
	  var d;
	  if (!c || "string" != typeof c) return null;
	  try {
		d = new b.DOMParser().parseFromString(c, "text/xml");
	  } catch (g) {
		d = void 0;
	  }
	  return d && !d.getElementsByTagName("parsererror").length || q.error("Invalid XML: " + c), d;
	};
	var Qc = /\[\]$/,
	  Cc = /\r?\n/g,
	  ud = /^(?:submit|button|image|reset|file)$/i,
	  vd = /^(?:input|select|textarea|keygen)/i;
	q.param = function (b, c) {
	  var d,
		g = [],
		l = function (b, c) {
		  var d = q.isFunction(c) ? c() : c;
		  g[g.length] = encodeURIComponent(b) + "=" + encodeURIComponent(null == d ? "" : d);
		};
	  if (Array.isArray(b) || b.jquery && !q.isPlainObject(b)) q.each(b, function () {
		l(this.name, this.value);
	  });else for (d in b) ja(d, b[d], c, l);
	  return g.join("&");
	};
	q.fn.extend({
	  serialize: function () {
		return q.param(this.serializeArray());
	  },
	  serializeArray: function () {
		return this.map(function () {
		  var b = q.prop(this, "elements");
		  return b ? q.makeArray(b) : this;
		}).filter(function () {
		  var b = this.type;
		  return this.name && !q(this).is(":disabled") && vd.test(this.nodeName) && !ud.test(b) && (this.checked || !rc.test(b));
		}).map(function (b, c) {
		  var d = q(this).val();
		  return null == d ? null : Array.isArray(d) ? q.map(d, function (b) {
			return {
			  name: c.name,
			  value: b.replace(Cc, "\r\n")
			};
		  }) : {
			name: c.name,
			value: d.replace(Cc, "\r\n")
		  };
		}).get();
	  }
	});
	var wd = /%20/g,
	  xd = /#.*$/,
	  yd = /([?&])_=[^&]*/,
	  zd = /^(.*?):[ \t]*([^\r\n]*)$/gm,
	  Ad = /^(?:GET|HEAD)$/,
	  Bd = /^\/\//,
	  Dc = {},
	  Tb = {},
	  Ec = "*/".concat("*"),
	  Yb = Z.createElement("a");
	Yb.href = Ab.href;
	q.extend({
	  active: 0,
	  lastModified: {},
	  etag: {},
	  ajaxSettings: {
		url: Ab.href,
		type: "GET",
		isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ab.protocol),
		global: !0,
		processData: !0,
		async: !0,
		contentType: "application/x-www-form-urlencoded; charset=UTF-8",
		accepts: {
		  "*": Ec,
		  text: "text/plain",
		  html: "text/html",
		  xml: "application/xml, text/xml",
		  json: "application/json, text/javascript"
		},
		contents: {
		  xml: /\bxml\b/,
		  html: /\bhtml/,
		  json: /\bjson\b/
		},
		responseFields: {
		  xml: "responseXML",
		  text: "responseText",
		  json: "responseJSON"
		},
		converters: {
		  "* text": String,
		  "text html": !0,
		  "text json": JSON.parse,
		  "text xml": q.parseXML
		},
		flatOptions: {
		  url: !0,
		  context: !0
		}
	  },
	  ajaxSetup: function (b, c) {
		return c ? pa(pa(b, q.ajaxSettings), c) : pa(q.ajaxSettings, b);
	  },
	  ajaxPrefilter: ma(Dc),
	  ajaxTransport: ma(Tb),
	  ajax: function (c, d) {
		function g(c, d, f, p) {
		  var O,
			z,
			I,
			T,
			ia = d;
		  if (!t) {
			t = !0;
			j && b.clearTimeout(j);
			l = void 0;
			e = p || "";
			J.readyState = 0 < c ? 4 : 0;
			p = 200 <= c && 300 > c || 304 === c;
			if (f) {
			  I = s;
			  for (var B = J, n, C, ba, ja, D = I.contents, M = I.dataTypes; "*" === M[0];) M.shift(), void 0 === n && (n = I.mimeType || B.getResponseHeader("Content-Type"));
			  if (n) for (C in D) if (D[C] && D[C].test(n)) {
				M.unshift(C);
				break;
			  }
			  if (M[0] in f) ba = M[0];else {
				for (C in f) {
				  if (!M[0] || I.converters[C + " " + M[0]]) {
					ba = C;
					break;
				  }
				  ja || (ja = C);
				}
				ba = ba || ja;
			  }
			  I = f = ba ? (ba !== M[0] && M.unshift(ba), f[ba]) : void 0;
			}
			var pa;
			a: {
			  f = s;
			  n = I;
			  C = J;
			  ba = p;
			  var ma, sa, H;
			  I = {};
			  B = f.dataTypes.slice();
			  if (B[1]) for (ma in f.converters) I[ma.toLowerCase()] = f.converters[ma];
			  for (ja = B.shift(); ja;) if (f.responseFields[ja] && (C[f.responseFields[ja]] = n), !H && ba && f.dataFilter && (n = f.dataFilter(n, f.dataType)), H = ja, ja = B.shift()) if ("*" === ja) ja = H;else if ("*" !== H && H !== ja) {
				if (ma = I[H + " " + ja] || I["* " + ja], !ma) for (pa in I) if (sa = pa.split(" "), sa[1] === ja && (ma = I[H + " " + sa[0]] || I["* " + sa[0]])) {
				  !0 === ma ? ma = I[pa] : !0 !== I[pa] && (ja = sa[0], B.unshift(sa[1]));
				  break;
				}
				if (!0 !== ma) if (ma && f.throws) n = ma(n);else try {
				  n = ma(n);
				} catch (wa) {
				  pa = {
					state: "parsererror",
					error: ma ? wa : "No conversion from " + H + " to " + ja
				  };
				  break a;
				}
			  }
			  pa = {
				state: "success",
				data: n
			  };
			}
			I = pa;
			p ? (s.ifModified && (T = J.getResponseHeader("Last-Modified"), T && (q.lastModified[r] = T), T = J.getResponseHeader("etag"), T && (q.etag[r] = T)), 204 === c || "HEAD" === s.type ? ia = "nocontent" : 304 === c ? ia = "notmodified" : (ia = I.state, O = I.data, z = I.error, p = !z)) : (z = ia, !c && ia || (ia = "error", 0 > c && (c = 0)));
			J.status = c;
			J.statusText = (d || ia) + "";
			p ? L.resolveWith(E, [O, ia, J]) : L.rejectWith(E, [J, ia, z]);
			J.statusCode(A);
			A = void 0;
			m && X.trigger(p ? "ajaxSuccess" : "ajaxError", [J, s, p ? O : z]);
			u.fireWith(E, [J, ia]);
			m && (X.trigger("ajaxComplete", [J, s]), --q.active || q.event.trigger("ajaxStop"));
		  }
		}
		"object" == typeof c && (d = c, c = void 0);
		d = d || {};
		var l,
		  r,
		  e,
		  f,
		  j,
		  p,
		  t,
		  m,
		  O,
		  z,
		  s = q.ajaxSetup({}, d),
		  E = s.context || s,
		  X = s.context && (E.nodeType || E.jquery) ? q(E) : q.event,
		  L = q.Deferred(),
		  u = q.Callbacks("once memory"),
		  A = s.statusCode || {},
		  I = {},
		  T = {},
		  ia = "canceled",
		  J = {
			readyState: 0,
			getResponseHeader: function (b) {
			  var c;
			  if (t) {
				if (!f) for (f = {}; c = zd.exec(e);) f[c[1].toLowerCase()] = c[2];
				c = f[b.toLowerCase()];
			  }
			  return null == c ? null : c;
			},
			getAllResponseHeaders: function () {
			  return t ? e : null;
			},
			setRequestHeader: function (b, c) {
			  return null == t && (b = T[b.toLowerCase()] = T[b.toLowerCase()] || b, I[b] = c), this;
			},
			overrideMimeType: function (b) {
			  return null == t && (s.mimeType = b), this;
			},
			statusCode: function (b) {
			  var c;
			  if (b) if (t) J.always(b[J.status]);else for (c in b) A[c] = [A[c], b[c]];
			  return this;
			},
			abort: function (b) {
			  b = b || ia;
			  return l && l.abort(b), g(0, b), this;
			}
		  };
		if (L.promise(J), s.url = ((c || s.url || Ab.href) + "").replace(Bd, Ab.protocol + "//"), s.type = d.method || d.type || s.method || s.type, s.dataTypes = (s.dataType || "*").toLowerCase().match(va) || [""], null == s.crossDomain) {
		  p = Z.createElement("a");
		  try {
			p.href = s.url, p.href = p.href, s.crossDomain = Yb.protocol + "//" + Yb.host != p.protocol + "//" + p.host;
		  } catch (B) {
			s.crossDomain = !0;
		  }
		}
		if (s.data && s.processData && "string" != typeof s.data && (s.data = q.param(s.data, s.traditional)), sa(Dc, s, d, J), t) return J;
		(m = q.event && s.global) && 0 === q.active++ && q.event.trigger("ajaxStart");
		s.type = s.type.toUpperCase();
		s.hasContent = !Ad.test(s.type);
		r = s.url.replace(xd, "");
		s.hasContent ? s.data && s.processData && 0 === (s.contentType || "").indexOf("application/x-www-form-urlencoded") && (s.data = s.data.replace(wd, "+")) : (z = s.url.slice(r.length), s.data && (r += (Xb.test(r) ? "&" : "?") + s.data, delete s.data), !1 === s.cache && (r = r.replace(yd, "$1"), z = (Xb.test(r) ? "&" : "?") + "_=" + Bc++ + z), s.url = r + z);
		s.ifModified && (q.lastModified[r] && J.setRequestHeader("If-Modified-Since", q.lastModified[r]), q.etag[r] && J.setRequestHeader("If-None-Match", q.etag[r]));
		(s.data && s.hasContent && !1 !== s.contentType || d.contentType) && J.setRequestHeader("Content-Type", s.contentType);
		J.setRequestHeader("Accept", s.dataTypes[0] && s.accepts[s.dataTypes[0]] ? s.accepts[s.dataTypes[0]] + ("*" !== s.dataTypes[0] ? ", " + Ec + "; q=0.01" : "") : s.accepts["*"]);
		for (O in s.headers) J.setRequestHeader(O, s.headers[O]);
		if (s.beforeSend && (!1 === s.beforeSend.call(E, J, s) || t)) return J.abort();
		if (ia = "abort", u.add(s.complete), J.done(s.success), J.fail(s.error), l = sa(Tb, s, d, J)) {
		  if (J.readyState = 1, m && X.trigger("ajaxSend", [J, s]), t) return J;
		  s.async && 0 < s.timeout && (j = b.setTimeout(function () {
			J.abort("timeout");
		  }, s.timeout));
		  try {
			t = !1, l.send(I, g);
		  } catch (n) {
			if (t) throw n;
			g(-1, n);
		  }
		} else g(-1, "No Transport");
		return J;
	  },
	  getJSON: function (b, c, d) {
		return q.get(b, c, d, "json");
	  },
	  getScript: function (b, c) {
		return q.get(b, void 0, c, "script");
	  }
	});
	q.each(["get", "post"], function (b, c) {
	  q[c] = function (b, d, g, l) {
		return q.isFunction(d) && (l = l || g, g = d, d = void 0), q.ajax(q.extend({
		  url: b,
		  type: c,
		  dataType: l,
		  data: d,
		  success: g
		}, q.isPlainObject(b) && b));
	  };
	});
	q._evalUrl = function (b) {
	  return q.ajax({
		url: b,
		type: "GET",
		dataType: "script",
		cache: !0,
		async: !1,
		global: !1,
		"throws": !0
	  });
	};
	q.fn.extend({
	  wrapAll: function (b) {
		var c;
		return this[0] && (q.isFunction(b) && (b = b.call(this[0])), c = q(b, this[0].ownerDocument).eq(0).clone(!0), this[0].parentNode && c.insertBefore(this[0]), c.map(function () {
		  for (var b = this; b.firstElementChild;) b = b.firstElementChild;
		  return b;
		}).append(this)), this;
	  },
	  wrapInner: function (b) {
		return q.isFunction(b) ? this.each(function (c) {
		  q(this).wrapInner(b.call(this, c));
		}) : this.each(function () {
		  var c = q(this),
			d = c.contents();
		  d.length ? d.wrapAll(b) : c.append(b);
		});
	  },
	  wrap: function (b) {
		var c = q.isFunction(b);
		return this.each(function (d) {
		  q(this).wrapAll(c ? b.call(this, d) : b);
		});
	  },
	  unwrap: function (b) {
		return this.parent(b).not("body").each(function () {
		  q(this).replaceWith(this.childNodes);
		}), this;
	  }
	});
	q.expr.pseudos.hidden = function (b) {
	  return !q.expr.pseudos.visible(b);
	};
	q.expr.pseudos.visible = function (b) {
	  return !(!b.offsetWidth && !b.offsetHeight && !b.getClientRects().length);
	};
	q.ajaxSettings.xhr = function () {
	  try {
		return new b.XMLHttpRequest();
	  } catch (c) {}
	};
	var Cd = {
		"0": 200,
		1223: 204
	  },
	  Bb = q.ajaxSettings.xhr();
	fa.cors = !!Bb && "withCredentials" in Bb;
	fa.ajax = Bb = !!Bb;
	q.ajaxTransport(function (c) {
	  var d, g;
	  if (fa.cors || Bb && !c.crossDomain) return {
		send: function (l, r) {
		  var e,
			f = c.xhr();
		  if (f.open(c.type, c.url, c.async, c.username, c.password), c.xhrFields) for (e in c.xhrFields) f[e] = c.xhrFields[e];
		  c.mimeType && f.overrideMimeType && f.overrideMimeType(c.mimeType);
		  c.crossDomain || l["X-Requested-With"] || (l["X-Requested-With"] = "XMLHttpRequest");
		  for (e in l) f.setRequestHeader(e, l[e]);
		  d = function (b) {
			return function () {
			  d && (d = g = f.onload = f.onerror = f.onabort = f.onreadystatechange = null, "abort" === b ? f.abort() : "error" === b ? "number" != typeof f.status ? r(0, "error") : r(f.status, f.statusText) : r(Cd[f.status] || f.status, f.statusText, "text" !== (f.responseType || "text") || "string" != typeof f.responseText ? {
				binary: f.response
			  } : {
				text: f.responseText
			  }, f.getAllResponseHeaders()));
			};
		  };
		  f.onload = d();
		  g = f.onerror = d("error");
		  void 0 !== f.onabort ? f.onabort = g : f.onreadystatechange = function () {
			4 === f.readyState && b.setTimeout(function () {
			  d && g();
			});
		  };
		  d = d("abort");
		  try {
			f.send(c.hasContent && c.data || null);
		  } catch (p) {
			if (d) throw p;
		  }
		},
		abort: function () {
		  d && d();
		}
	  };
	});
	q.ajaxPrefilter(function (b) {
	  b.crossDomain && (b.contents.script = !1);
	});
	q.ajaxSetup({
	  accepts: {
		script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
	  },
	  contents: {
		script: /\b(?:java|ecma)script\b/
	  },
	  converters: {
		"text script": function (b) {
		  return q.globalEval(b), b;
		}
	  }
	});
	q.ajaxPrefilter("script", function (b) {
	  void 0 === b.cache && (b.cache = !1);
	  b.crossDomain && (b.type = "GET");
	});
	q.ajaxTransport("script", function (b) {
	  if (b.crossDomain) {
		var c, d;
		return {
		  send: function (g, l) {
			c = q("<script>").prop({
			  charset: b.scriptCharset,
			  src: b.url
			}).on("load error", d = function (b) {
			  c.remove();
			  d = null;
			  b && l("error" === b.type ? 404 : 200, b.type);
			});
			Z.head.appendChild(c[0]);
		  },
		  abort: function () {
			d && d();
		  }
		};
	  }
	});
	var Fc = [],
	  Zb = /(=)\?(?=&|$)|\?\?/;
	q.ajaxSetup({
	  jsonp: "callback",
	  jsonpCallback: function () {
		var b = Fc.pop() || q.expando + "_" + Bc++;
		return this[b] = !0, b;
	  }
	});
	q.ajaxPrefilter("json jsonp", function (c, d, g) {
	  var l,
		r,
		e,
		f = !1 !== c.jsonp && (Zb.test(c.url) ? "url" : "string" == typeof c.data && 0 === (c.contentType || "").indexOf("application/x-www-form-urlencoded") && Zb.test(c.data) && "data");
	  if (f || "jsonp" === c.dataTypes[0]) return l = c.jsonpCallback = q.isFunction(c.jsonpCallback) ? c.jsonpCallback() : c.jsonpCallback, f ? c[f] = c[f].replace(Zb, "$1" + l) : !1 !== c.jsonp && (c.url += (Xb.test(c.url) ? "&" : "?") + c.jsonp + "=" + l), c.converters["script json"] = function () {
		return e || q.error(l + " was not called"), e[0];
	  }, c.dataTypes[0] = "json", r = b[l], b[l] = function () {
		e = arguments;
	  }, g.always(function () {
		void 0 === r ? q(b).removeProp(l) : b[l] = r;
		c[l] && (c.jsonpCallback = d.jsonpCallback, Fc.push(l));
		e && q.isFunction(r) && r(e[0]);
		e = r = void 0;
	  }), "script";
	});
	var Dd = fa,
	  Gc,
	  Hc = Z.implementation.createHTMLDocument("").body;
	Gc = (Hc.innerHTML = "<form></form><form></form>", 2 === Hc.childNodes.length);
	Dd.createHTMLDocument = Gc;
	q.parseHTML = function (b, c, d) {
	  if ("string" != typeof b) return [];
	  "boolean" == typeof c && (d = c, c = !1);
	  var g, l, r;
	  return c || (fa.createHTMLDocument ? (c = Z.implementation.createHTMLDocument(""), g = c.createElement("base"), g.href = Z.location.href, c.head.appendChild(g)) : c = Z), l = nc.exec(b), r = !d && [], l ? [c.createElement(l[1])] : (l = H([b], c, r), r && r.length && q(r).remove(), q.merge([], l.childNodes));
	};
	q.fn.load = function (b, c, d) {
	  var g,
		l,
		r,
		e = this,
		f = b.indexOf(" ");
	  return -1 < f && (g = X(b.slice(f)), b = b.slice(0, f)), q.isFunction(c) ? (d = c, c = void 0) : c && "object" == typeof c && (l = "POST"), 0 < e.length && q.ajax({
		url: b,
		type: l || "GET",
		dataType: "html",
		data: c
	  }).done(function (b) {
		r = arguments;
		e.html(g ? q("<div>").append(q.parseHTML(b)).find(g) : b);
	  }).always(d && function (b, c) {
		e.each(function () {
		  d.apply(this, r || [b.responseText, c, b]);
		});
	  }), this;
	};
	q.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "), function (b, c) {
	  q.fn[c] = function (b) {
		return this.on(c, b);
	  };
	});
	q.expr.pseudos.animated = function (b) {
	  return q.grep(q.timers, function (c) {
		return b === c.elem;
	  }).length;
	};
	q.offset = {
	  setOffset: function (b, c, d) {
		var g,
		  l,
		  r,
		  e,
		  f,
		  p,
		  j = q.css(b, "position"),
		  t = q(b),
		  m = {};
		"static" === j && (b.style.position = "relative");
		f = t.offset();
		r = q.css(b, "top");
		p = q.css(b, "left");
		("absolute" === j || "fixed" === j) && -1 < (r + p).indexOf("auto") ? (g = t.position(), e = g.top, l = g.left) : (e = parseFloat(r) || 0, l = parseFloat(p) || 0);
		q.isFunction(c) && (c = c.call(b, d, q.extend({}, f)));
		null != c.top && (m.top = c.top - f.top + e);
		null != c.left && (m.left = c.left - f.left + l);
		"using" in c ? c.using.call(b, m) : t.css(m);
	  }
	};
	q.fn.extend({
	  offset: function (b) {
		if (arguments.length) return void 0 === b ? this : this.each(function (c) {
		  q.offset.setOffset(this, b, c);
		});
		var c,
		  d,
		  g,
		  l,
		  r = this[0];
		if (r) return r.getClientRects().length ? (g = r.getBoundingClientRect(), c = r.ownerDocument, d = c.documentElement, l = c.defaultView, {
		  top: g.top + l.pageYOffset - d.clientTop,
		  left: g.left + l.pageXOffset - d.clientLeft
		}) : {
		  top: 0,
		  left: 0
		};
	  },
	  position: function () {
		if (this[0]) {
		  var b,
			c,
			d = this[0],
			g = {
			  top: 0,
			  left: 0
			};
		  return "fixed" === q.css(d, "position") ? c = d.getBoundingClientRect() : (b = this.offsetParent(), c = this.offset(), f(b[0], "html") || (g = b.offset()), g = {
			top: g.top + q.css(b[0], "borderTopWidth", !0),
			left: g.left + q.css(b[0], "borderLeftWidth", !0)
		  }), {
			top: c.top - g.top - q.css(d, "marginTop", !0),
			left: c.left - g.left - q.css(d, "marginLeft", !0)
		  };
		}
	  },
	  offsetParent: function () {
		return this.map(function () {
		  for (var b = this.offsetParent; b && "static" === q.css(b, "position");) b = b.offsetParent;
		  return b || Pb;
		});
	  }
	});
	q.each({
	  scrollLeft: "pageXOffset",
	  scrollTop: "pageYOffset"
	}, function (b, c) {
	  var d = "pageYOffset" === c;
	  q.fn[b] = function (g) {
		return Ka(this, function (b, g, l) {
		  var r;
		  return q.isWindow(b) ? r = b : 9 === b.nodeType && (r = b.defaultView), void 0 === l ? r ? r[c] : b[g] : void (r ? r.scrollTo(d ? r.pageXOffset : l, d ? l : r.pageYOffset) : b[g] = l);
		}, b, g, arguments.length);
	  };
	});
	q.each(["top", "left"], function (b, c) {
	  q.cssHooks[c] = z(fa.pixelPosition, function (b, d) {
		if (d) return d = t(b, c), Sb.test(d) ? q(b).position()[c] + "px" : d;
	  });
	});
	q.each({
	  Height: "height",
	  Width: "width"
	}, function (b, c) {
	  q.each({
		padding: "inner" + b,
		content: c,
		"": "outer" + b
	  }, function (d, g) {
		q.fn[g] = function (l, r) {
		  var e = arguments.length && (d || "boolean" != typeof l),
			f = d || (!0 === l || !0 === r ? "margin" : "border");
		  return Ka(this, function (c, d, l) {
			var r;
			return q.isWindow(c) ? 0 === g.indexOf("outer") ? c["inner" + b] : c.document.documentElement["client" + b] : 9 === c.nodeType ? (r = c.documentElement, Math.max(c.body["scroll" + b], r["scroll" + b], c.body["offset" + b], r["offset" + b], r["client" + b])) : void 0 === l ? q.css(c, d, f) : q.style(c, d, l, f);
		  }, c, e ? l : void 0, e);
		};
	  });
	});
	q.fn.extend({
	  bind: function (b, c, d) {
		return this.on(b, null, c, d);
	  },
	  unbind: function (b, c) {
		return this.off(b, null, c);
	  },
	  delegate: function (b, c, d, g) {
		return this.on(c, b, d, g);
	  },
	  undelegate: function (b, c, d) {
		return 1 === arguments.length ? this.off(b, "**") : this.off(c, b || "**", d);
	  }
	});
	q.holdReady = function (b) {
	  b ? q.readyWait++ : q.ready(!0);
	};
	q.isArray = Array.isArray;
	q.parseJSON = JSON.parse;
	q.nodeName = f;
	"function" == typeof define && define.amd && define("jquery", [], function () {
	  return q;
	});
	var Ed = b.jQuery,
	  Fd = b.$;
	return q.noConflict = function (c) {
	  return b.$ === q && (b.$ = Fd), c && b.jQuery === q && (b.jQuery = Ed), q;
	}, c || (b.jQuery = b.$ = q), q;
  });
  function getInternetExplorerVersion() {
	var b = -1;
	"Microsoft Internet Explorer" == navigator.appName && null != /MSIE ([0-9]{1,}[.0-9]{0,})/.exec(navigator.userAgent) && (b = parseFloat(RegExp.$1));
	return b;
  }
  var ie = getInternetExplorerVersion();
  function getQueryVariable(b) {
	for (var c = window.location.search.substring(1).split("&"), d = 0; d < c.length; d++) {
	  var e = c[d].split("=");
	  if (decodeURIComponent(e[0]) == b) return decodeURIComponent(e[1]);
	}
  }
  this.jukebox = {};
  jukebox.Player = function (b, c) {
	this.id = ++jukebox.__jukeboxId;
	this.origin = c || null;
	this.settings = {};
	for (var d in this.defaults) this.settings[d] = this.defaults[d];
	if ("[object Object]" === Object.prototype.toString.call(b)) for (var e in b) this.settings[e] = b[e];
	"[object Function]" === Object.prototype.toString.call(jukebox.Manager) && (jukebox.Manager = new jukebox.Manager());
	this.resource = this.isPlaying = null;
	this.resource = "[object Object]" === Object.prototype.toString.call(jukebox.Manager) ? jukebox.Manager.getPlayableResource(this.settings.resources) : this.settings.resources[0] || null;
	if (null === this.resource) throw "Your browser can't playback the given resources - or you have missed to include jukebox.Manager";
	this.__init();
	return this;
  };
  jukebox.__jukeboxId = 0;
  jukebox.Player.prototype = {
	defaults: {
	  resources: [],
	  autoplay: !1,
	  spritemap: {},
	  flashMediaElement: "./swf/FlashMediaElement.swf",
	  timeout: 1E3
	},
	__addToManager: function () {
	  !0 !== this.__wasAddedToManager && (jukebox.Manager.add(this), this.__wasAddedToManager = !0);
	},
	__init: function () {
	  var b = this,
		c = this.settings,
		d = {},
		e;
	  jukebox.Manager && void 0 !== jukebox.Manager.features && (d = jukebox.Manager.features);
	  if (!0 === d.html5audio) {
		this.context = new Audio();
		this.context.src = this.resource;
		if (null === this.origin) {
		  var f = function (c) {
			b.__addToManager(c);
		  };
		  this.context.addEventListener("canplaythrough", f, !0);
		  window.setTimeout(function () {
			b.context.removeEventListener("canplaythrough", f, !0);
			f("timeout");
		  }, c.timeout);
		}
		this.context.autobuffer = !0;
		this.context.preload = !0;
		for (e in this.HTML5API) this[e] = this.HTML5API[e];
		1 < d.channels ? !0 === c.autoplay ? this.context.autoplay = !0 : void 0 !== c.spritemap[c.autoplay] && this.play(c.autoplay) : 1 === d.channels && void 0 !== c.spritemap[c.autoplay] && (this.backgroundMusic = c.spritemap[c.autoplay], this.backgroundMusic.started = Date.now ? Date.now() : +new Date(), this.play(c.autoplay));
		1 == d.channels && !0 !== c.canPlayBackground && (window.addEventListener("pagehide", function () {
		  null !== b.isPlaying && (b.pause(), b.__wasAutoPaused = !0);
		}), window.addEventListener("pageshow", function () {
		  b.__wasAutoPaused && (b.resume(), delete b._wasAutoPaused);
		}));
	  } else if (!0 === d.flashaudio) {
		for (e in this.FLASHAPI) this[e] = this.FLASHAPI[e];
		d = ["id=jukebox-flashstream-" + this.id, "autoplay=" + c.autoplay, "file=" + window.encodeURIComponent(this.resource)];
		this.__initFlashContext(d);
		!0 === c.autoplay ? this.play(0) : c.spritemap[c.autoplay] && this.play(c.autoplay);
	  } else throw "Your Browser does not support Flash Audio or HTML5 Audio.";
	},
	__initFlashContext: function (b) {
	  var c,
		d = this.settings.flashMediaElement,
		e,
		f = {
		  flashvars: b.join("&"),
		  quality: "high",
		  bgcolor: "#000000",
		  wmode: "transparent",
		  allowscriptaccess: "always",
		  allowfullscreen: "true"
		};
	  if (navigator.userAgent.match(/MSIE/)) {
		c = document.createElement("div");
		document.getElementsByTagName("body")[0].appendChild(c);
		var j = document.createElement("object");
		j.id = "jukebox-flashstream-" + this.id;
		j.setAttribute("type", "application/x-shockwave-flash");
		j.setAttribute("classid", "clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
		j.setAttribute("width", "0");
		j.setAttribute("height", "0");
		f.movie = d + "?x=" + (Date.now ? Date.now() : +new Date());
		f.flashvars = b.join("&amp;");
		for (e in f) b = document.createElement("param"), b.setAttribute("name", e), b.setAttribute("value", f[e]), j.appendChild(b);
		c.outerHTML = j.outerHTML;
		this.context = document.getElementById("jukebox-flashstream-" + this.id);
	  } else {
		c = document.createElement("embed");
		c.id = "jukebox-flashstream-" + this.id;
		c.setAttribute("type", "application/x-shockwave-flash");
		c.setAttribute("width", "100");
		c.setAttribute("height", "100");
		f.play = !1;
		f.loop = !1;
		f.src = d + "?x=" + (Date.now ? Date.now() : +new Date());
		for (e in f) c.setAttribute(e, f[e]);
		document.getElementsByTagName("body")[0].appendChild(c);
		this.context = c;
	  }
	},
	backgroundHackForiOS: function () {
	  if (void 0 !== this.backgroundMusic) {
		var b = Date.now ? Date.now() : +new Date();
		void 0 === this.backgroundMusic.started ? (this.backgroundMusic.started = b, this.setCurrentTime(this.backgroundMusic.start)) : (this.backgroundMusic.lastPointer = (b - this.backgroundMusic.started) / 1E3 % (this.backgroundMusic.end - this.backgroundMusic.start) + this.backgroundMusic.start, this.play(this.backgroundMusic.lastPointer));
	  }
	},
	play: function (b, c) {
	  if (null !== this.isPlaying && !0 !== c) void 0 !== jukebox.Manager && jukebox.Manager.addToQueue(b, this.id);else {
		var d = this.settings.spritemap,
		  e;
		if (void 0 !== d[b]) e = d[b].start;else if ("number" === typeof b) {
		  e = b;
		  for (var f in d) if (e >= d[f].start && e <= d[f].end) {
			b = f;
			break;
		  }
		}
		void 0 !== e && "[object Object]" === Object.prototype.toString.call(d[b]) && (this.isPlaying = this.settings.spritemap[b], this.context.play && this.context.play(), this.wasReady = this.setCurrentTime(e));
	  }
	},
	stop: function () {
	  this.__lastPosition = 0;
	  this.isPlaying = null;
	  this.backgroundMusic ? this.backgroundHackForiOS() : this.context.pause();
	  return !0;
	},
	pause: function () {
	  this.isPlaying = null;
	  this.__lastPosition = this.getCurrentTime();
	  this.context.pause();
	  return this.__lastPosition;
	},
	resume: function (b) {
	  b = "number" === typeof b ? b : this.__lastPosition;
	  if (null !== b) return this.play(b), this.__lastPosition = null, !0;
	  this.context.play();
	  return !1;
	},
	HTML5API: {
	  getVolume: function () {
		return this.context.volume || 1;
	  },
	  setVolume: function (b) {
		this.context.volume = b;
		return 1E-4 > Math.abs(this.context.volume - b) ? !0 : !1;
	  },
	  getCurrentTime: function () {
		return this.context.currentTime || 0;
	  },
	  setCurrentTime: function (b) {
		try {
		  return this.context.currentTime = b, !0;
		} catch (c) {
		  return !1;
		}
	  }
	},
	FLASHAPI: {
	  getVolume: function () {
		return this.context && "function" === typeof this.context.getVolume ? this.context.getVolume() : 1;
	  },
	  setVolume: function (b) {
		return this.context && "function" === typeof this.context.setVolume ? (this.context.setVolume(b), !0) : !1;
	  },
	  getCurrentTime: function () {
		return this.context && "function" === typeof this.context.getCurrentTime ? this.context.getCurrentTime() : 0;
	  },
	  setCurrentTime: function (b) {
		return this.context && "function" === typeof this.context.setCurrentTime ? this.context.setCurrentTime(b) : !1;
	  }
	}
  };
  if (void 0 === this.jukebox) throw "jukebox.Manager requires jukebox.Player (Player.js) to run properly.";
  jukebox.Manager = function (b) {
	this.features = {};
	this.codecs = {};
	this.__players = {};
	this.__playersLength = 0;
	this.__clones = {};
	this.__queue = [];
	this.settings = {};
	for (var c in this.defaults) this.settings[c] = this.defaults[c];
	if ("[object Object]" === Object.prototype.toString.call(b)) for (var d in b) this.settings[d] = b[d];
	this.__detectFeatures();
	jukebox.Manager.__initialized = !1 === this.settings.useGameLoop ? window.setInterval(function () {
	  jukebox.Manager.loop();
	}, 20) : !0;
  };
  jukebox.Manager.prototype = {
	defaults: {
	  useFlash: !1,
	  useGameLoop: !1
	},
	__detectFeatures: function () {
	  var b = window.Audio && new Audio();
	  if (b && b.canPlayType && !1 === this.settings.useFlash) {
		for (var c = [{
			e: "3gp",
			m: ["audio/3gpp", "audio/amr"]
		  }, {
			e: "aac",
			m: ["audio/aac", "audio/aacp"]
		  }, {
			e: "amr",
			m: ["audio/amr", "audio/3gpp"]
		  }, {
			e: "caf",
			m: ["audio/IMA-ADPCM", "audio/x-adpcm", "audio/x-aiff; codecs=\"IMA-ADPCM, ADPCM\""]
		  }, {
			e: "m4a",
			m: "audio/mp4{audio/mp4; codecs=\"mp4a.40.2,avc1.42E01E\"{audio/mpeg4{audio/mpeg4-generic{audio/mp4a-latm{audio/MP4A-LATM{audio/x-m4a".split("{")
		  }, {
			e: "mp3",
			m: ["audio/mp3", "audio/mpeg", "audio/mpeg; codecs=\"mp3\"", "audio/MPA", "audio/mpa-robust"]
		  }, {
			e: "mpga",
			m: ["audio/MPA", "audio/mpa-robust", "audio/mpeg", "video/mpeg"]
		  }, {
			e: "mp4",
			m: ["audio/mp4", "video/mp4"]
		  }, {
			e: "ogg",
			m: ["application/ogg", "audio/ogg", "audio/ogg; codecs=\"theora, vorbis\"", "video/ogg", "video/ogg; codecs=\"theora, vorbis\""]
		  }, {
			e: "wav",
			m: ["audio/wave", "audio/wav", "audio/wav; codecs=\"1\"", "audio/x-wav", "audio/x-pn-wav"]
		  }, {
			e: "webm",
			m: ["audio/webm", "audio/webm; codecs=\"vorbis\"", "video/webm"]
		  }], d, e, f = 0, j = c.length; f < j; f++) if (e = c[f].e, c[f].m.length && "object" === typeof c[f].m) for (var n = 0, m = c[f].m.length; n < m; n++) if (d = c[f].m[n], "" !== b.canPlayType(d)) {
		  this.codecs[e] = d;
		  break;
		} else this.codecs[e] || (this.codecs[e] = !1);
		this.features.html5audio = !(!this.codecs.mp3 && !this.codecs.ogg && !this.codecs.webm && !this.codecs.wav);
		this.features.channels = 8;
		b.volume = 0.1337;
		this.features.volume = !!(1E-4 > Math.abs(b.volume - 0.1337));
		navigator.userAgent.match(/iPhone|iPod|iPad/i) && (this.features.channels = 1);
	  }
	  this.features.flashaudio = !!navigator.mimeTypes["application/x-shockwave-flash"] || !!navigator.plugins["Shockwave Flash"] || !1;
	  if (window.ActiveXObject) try {
		new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"), this.features.flashaudio = !0;
	  } catch (g) {}
	  !0 === this.settings.useFlash && (this.features.flashaudio = !0);
	  !0 === this.features.flashaudio && !this.features.html5audio && (this.codecs.mp3 = "audio/mp3", this.codecs.mpga = "audio/mpeg", this.codecs.mp4 = "audio/mp4", this.codecs.m4a = "audio/mp4", this.codecs["3gp"] = "audio/3gpp", this.codecs.amr = "audio/amr", this.features.volume = !0, this.features.channels = 1);
	},
	__getPlayerById: function (b) {
	  return this.__players && void 0 !== this.__players[b] ? this.__players[b] : null;
	},
	__getClone: function (b, c) {
	  for (var d in this.__clones) {
		var e = this.__clones[d];
		if (null === e.isPlaying && e.origin === b) return e;
	  }
	  if ("[object Object]" === Object.prototype.toString.call(c)) {
		d = {};
		for (var f in c) d[f] = c[f];
		d.autoplay = !1;
		f = new jukebox.Player(d, b);
		f.isClone = !0;
		f.wasReady = !1;
		return this.__clones[f.id] = f;
	  }
	  return null;
	},
	loop: function () {
	  if (0 !== this.__playersLength) if (this.__queue.length && this.__playersLength < this.features.channels) {
		var b = this.__queue[0],
		  c = this.__getPlayerById(b.origin);
		if (null !== c) {
		  var d = this.__getClone(b.origin, c.settings);
		  null !== d && (!0 === this.features.volume && (c = this.__players[b.origin]) && d.setVolume(c.getVolume()), this.add(d), d.play(b.pointer, !0));
		}
		this.__queue.splice(0, 1);
	  } else for (d in this.__queue.length && 1 === this.features.channels && (b = this.__queue[0], c = this.__getPlayerById(b.origin), null !== c && c.play(b.pointer, !0), this.__queue.splice(0, 1)), this.__players) b = this.__players[d], c = b.getCurrentTime() || 0, b.isPlaying && !1 === b.wasReady ? b.wasReady = b.setCurrentTime(b.isPlaying.start) : b.isPlaying && !0 === b.wasReady ? c > b.isPlaying.end && (!0 === b.isPlaying.loop ? b.play(b.isPlaying.start, !0) : b.stop()) : b.isClone && null === b.isPlaying ? this.remove(b) : void 0 !== b.backgroundMusic && null === b.isPlaying && c > b.backgroundMusic.end && b.backgroundHackForiOS();
	},
	getPlayableResource: function (b) {
	  "[object Array]" !== Object.prototype.toString.call(b) && (b = [b]);
	  for (var c = 0, d = b.length; c < d; c++) {
		var e = b[c],
		  f = e.match(/\.([^\.]*)$/)[1];
		if (f && this.codecs[f]) return e;
	  }
	  return null;
	},
	add: function (b) {
	  return b instanceof jukebox.Player && void 0 === this.__players[b.id] ? (this.__playersLength++, this.__players[b.id] = b, !0) : !1;
	},
	remove: function (b) {
	  return b instanceof jukebox.Player && void 0 !== this.__players[b.id] ? (this.__playersLength--, delete this.__players[b.id], !0) : !1;
	},
	addToQueue: function (b, c) {
	  return ("string" === typeof b || "number" === typeof b) && void 0 !== this.__players[c] ? (this.__queue.push({
		pointer: b,
		origin: c
	  }), !0) : !1;
	}
  };
  (function () {
	var b = function () {
	  this.init();
	};
	b.prototype = {
	  init: function () {
		var b = this || c;
		b._counter = 1E3;
		b._codecs = {};
		b._howls = [];
		b._muted = !1;
		b._volume = 1;
		b._canPlayEvent = "canplaythrough";
		b._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null;
		b.masterGain = null;
		b.noAudio = !1;
		b.usingWebAudio = !0;
		b.autoSuspend = !0;
		b.ctx = null;
		b.mobileAutoEnable = !0;
		b._setup();
		return b;
	  },
	  volume: function (b) {
		var d = this || c;
		b = parseFloat(b);
		d.ctx || m();
		if ("undefined" !== typeof b && 0 <= b && 1 >= b) {
		  d._volume = b;
		  if (d._muted) return d;
		  d.usingWebAudio && d.masterGain.gain.setValueAtTime(b, c.ctx.currentTime);
		  for (var e = 0; e < d._howls.length; e++) if (!d._howls[e]._webAudio) for (var f = d._howls[e]._getSoundIds(), j = 0; j < f.length; j++) {
			var n = d._howls[e]._soundById(f[j]);
			n && n._node && (n._node.volume = n._volume * b);
		  }
		  return d;
		}
		return d._volume;
	  },
	  mute: function (b) {
		var d = this || c;
		d.ctx || m();
		d._muted = b;
		d.usingWebAudio && d.masterGain.gain.setValueAtTime(b ? 0 : d._volume, c.ctx.currentTime);
		for (var e = 0; e < d._howls.length; e++) if (!d._howls[e]._webAudio) for (var f = d._howls[e]._getSoundIds(), j = 0; j < f.length; j++) {
		  var n = d._howls[e]._soundById(f[j]);
		  n && n._node && (n._node.muted = b ? !0 : n._muted);
		}
		return d;
	  },
	  unload: function () {
		for (var b = this || c, d = b._howls.length - 1; 0 <= d; d--) b._howls[d].unload();
		b.usingWebAudio && b.ctx && "undefined" !== typeof b.ctx.close && (b.ctx.close(), b.ctx = null, m());
		return b;
	  },
	  codecs: function (b) {
		return (this || c)._codecs[b.replace(/^x-/, "")];
	  },
	  _setup: function () {
		var b = this || c;
		b.state = b.ctx ? b.ctx.state || "running" : "running";
		b._autoSuspend();
		if (!b.usingWebAudio) if ("undefined" !== typeof Audio) try {
		  var d = new Audio();
		  "undefined" === typeof d.oncanplaythrough && (b._canPlayEvent = "canplay");
		} catch (e) {
		  b.noAudio = !0;
		} else b.noAudio = !0;
		try {
		  d = new Audio(), d.muted && (b.noAudio = !0);
		} catch (f) {}
		b.noAudio || b._setupCodecs();
		return b;
	  },
	  _setupCodecs: function () {
		var b = this || c,
		  d = null;
		try {
		  d = "undefined" !== typeof Audio ? new Audio() : null;
		} catch (e) {
		  return b;
		}
		if (!d || "function" !== typeof d.canPlayType) return b;
		var f = d.canPlayType("audio/mpeg;").replace(/^no$/, ""),
		  j = b._navigator && b._navigator.userAgent.match(/OPR\/([0-6].)/g),
		  j = j && 33 > parseInt(j[0].split("/")[1], 10);
		b._codecs = {
		  mp3: !(j || !f && !d.canPlayType("audio/mp3;").replace(/^no$/, "")),
		  mpeg: !!f,
		  opus: !!d.canPlayType("audio/ogg; codecs=\"opus\"").replace(/^no$/, ""),
		  ogg: !!d.canPlayType("audio/ogg; codecs=\"vorbis\"").replace(/^no$/, ""),
		  oga: !!d.canPlayType("audio/ogg; codecs=\"vorbis\"").replace(/^no$/, ""),
		  wav: !!d.canPlayType("audio/wav; codecs=\"1\"").replace(/^no$/, ""),
		  aac: !!d.canPlayType("audio/aac;").replace(/^no$/, ""),
		  caf: !!d.canPlayType("audio/x-caf;").replace(/^no$/, ""),
		  m4a: !!(d.canPlayType("audio/x-m4a;") || d.canPlayType("audio/m4a;") || d.canPlayType("audio/aac;")).replace(/^no$/, ""),
		  mp4: !!(d.canPlayType("audio/x-mp4;") || d.canPlayType("audio/mp4;") || d.canPlayType("audio/aac;")).replace(/^no$/, ""),
		  weba: !!d.canPlayType("audio/webm; codecs=\"vorbis\"").replace(/^no$/, ""),
		  webm: !!d.canPlayType("audio/webm; codecs=\"vorbis\"").replace(/^no$/, ""),
		  dolby: !!d.canPlayType("audio/mp4; codecs=\"ec-3\"").replace(/^no$/, ""),
		  flac: !!(d.canPlayType("audio/x-flac;") || d.canPlayType("audio/flac;")).replace(/^no$/, "")
		};
		return b;
	  },
	  _enableMobileAudio: function () {
		var b = this || c,
		  d = /iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator && b._navigator.userAgent),
		  e = !!("ontouchend" in window || b._navigator && 0 < b._navigator.maxTouchPoints || b._navigator && 0 < b._navigator.msMaxTouchPoints);
		if (!b._mobileEnabled && b.ctx && (d || e)) {
		  b._mobileEnabled = !1;
		  !b._mobileUnloaded && 44100 !== b.ctx.sampleRate && (b._mobileUnloaded = !0, b.unload());
		  b._scratchBuffer = b.ctx.createBuffer(1, 1, 22050);
		  var f = function () {
			c._autoResume();
			var d = b.ctx.createBufferSource();
			d.buffer = b._scratchBuffer;
			d.connect(b.ctx.destination);
			"undefined" === typeof d.start ? d.noteOn(0) : d.start(0);
			"function" === typeof b.ctx.resume && b.ctx.resume();
			d.onended = function () {
			  d.disconnect(0);
			  b._mobileEnabled = !0;
			  b.mobileAutoEnable = !1;
			  document.removeEventListener("touchstart", f, !0);
			  document.removeEventListener("touchend", f, !0);
			};
		  };
		  document.addEventListener("touchstart", f, !0);
		  document.addEventListener("touchend", f, !0);
		  return b;
		}
	  },
	  _autoSuspend: function () {
		var b = this;
		if (b.autoSuspend && b.ctx && "undefined" !== typeof b.ctx.suspend && c.usingWebAudio) {
		  for (var d = 0; d < b._howls.length; d++) if (b._howls[d]._webAudio) for (var e = 0; e < b._howls[d]._sounds.length; e++) if (!b._howls[d]._sounds[e]._paused) return b;
		  b._suspendTimer && clearTimeout(b._suspendTimer);
		  b._suspendTimer = setTimeout(function () {
			b.autoSuspend && (b._suspendTimer = null, b.state = "suspending", b.ctx.suspend().then(function () {
			  b.state = "suspended";
			  b._resumeAfterSuspend && (delete b._resumeAfterSuspend, b._autoResume());
			}));
		  }, 3E4);
		  return b;
		}
	  },
	  _autoResume: function () {
		var b = this;
		if (b.ctx && "undefined" !== typeof b.ctx.resume && c.usingWebAudio) return "running" === b.state && b._suspendTimer ? (clearTimeout(b._suspendTimer), b._suspendTimer = null) : "suspended" === b.state ? (b.ctx.resume().then(function () {
		  b.state = "running";
		  for (var c = 0; c < b._howls.length; c++) b._howls[c]._emit("resume");
		}), b._suspendTimer && (clearTimeout(b._suspendTimer), b._suspendTimer = null)) : "suspending" === b.state && (b._resumeAfterSuspend = !0), b;
	  }
	};
	var c = new b(),
	  d = function (b) {
		!b.src || 0 === b.src.length ? console.error("An array of source files must be passed with any new Howl.") : this.init(b);
	  };
	d.prototype = {
	  init: function (b) {
		var d = this;
		c.ctx || m();
		d._autoplay = b.autoplay || !1;
		d._format = "string" !== typeof b.format ? b.format : [b.format];
		d._html5 = b.html5 || !1;
		d._muted = b.mute || !1;
		d._loop = b.loop || !1;
		d._pool = b.pool || 5;
		d._preload = "boolean" === typeof b.preload ? b.preload : !0;
		d._rate = b.rate || 1;
		d._sprite = b.sprite || {};
		d._src = "string" !== typeof b.src ? b.src : [b.src];
		d._volume = void 0 !== b.volume ? b.volume : 1;
		d._xhrWithCredentials = b.xhrWithCredentials || !1;
		d._duration = 0;
		d._state = "unloaded";
		d._sounds = [];
		d._endTimers = {};
		d._queue = [];
		d._playLock = !1;
		d._onend = b.onend ? [{
		  fn: b.onend
		}] : [];
		d._onfade = b.onfade ? [{
		  fn: b.onfade
		}] : [];
		d._onload = b.onload ? [{
		  fn: b.onload
		}] : [];
		d._onloaderror = b.onloaderror ? [{
		  fn: b.onloaderror
		}] : [];
		d._onplayerror = b.onplayerror ? [{
		  fn: b.onplayerror
		}] : [];
		d._onpause = b.onpause ? [{
		  fn: b.onpause
		}] : [];
		d._onplay = b.onplay ? [{
		  fn: b.onplay
		}] : [];
		d._onstop = b.onstop ? [{
		  fn: b.onstop
		}] : [];
		d._onmute = b.onmute ? [{
		  fn: b.onmute
		}] : [];
		d._onvolume = b.onvolume ? [{
		  fn: b.onvolume
		}] : [];
		d._onrate = b.onrate ? [{
		  fn: b.onrate
		}] : [];
		d._onseek = b.onseek ? [{
		  fn: b.onseek
		}] : [];
		d._onresume = [];
		d._webAudio = c.usingWebAudio && !d._html5;
		"undefined" !== typeof c.ctx && c.ctx && c.mobileAutoEnable && c._enableMobileAudio();
		c._howls.push(d);
		d._autoplay && d._queue.push({
		  event: "play",
		  action: function () {
			d.play();
		  }
		});
		d._preload && d.load();
		return d;
	  },
	  load: function () {
		var b = null;
		if (c.noAudio) this._emit("loaderror", null, "No audio support.");else {
		  "string" === typeof this._src && (this._src = [this._src]);
		  for (var d = 0; d < this._src.length; d++) {
			var m, B;
			if (this._format && this._format[d]) m = this._format[d];else {
			  B = this._src[d];
			  if ("string" !== typeof B) {
				this._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
				continue;
			  }
			  (m = /^data:audio\/([^;,]+);/i.exec(B)) || (m = /\.([^.]+)$/.exec(B.split("?", 1)[0]));
			  m && (m = m[1].toLowerCase());
			}
			m || console.warn("No file extension was found. Consider using the \"format\" property or specify an extension.");
			if (m && c.codecs(m)) {
			  b = this._src[d];
			  break;
			}
		  }
		  if (b) {
			this._src = b;
			this._state = "loading";
			"https:" === window.location.protocol && "http:" === b.slice(0, 5) && (this._html5 = !0, this._webAudio = !1);
			new e(this);
			if (this._webAudio) {
			  var C = this,
				D = C._src;
			  if (f[D]) C._duration = f[D].duration, n(C);else if (/^data:[^;]+;base64,/.test(D)) {
				b = atob(D.split(",")[1]);
				d = new Uint8Array(b.length);
				for (m = 0; m < b.length; ++m) d[m] = b.charCodeAt(m);
				j(d.buffer, C);
			  } else {
				var F = new XMLHttpRequest();
				F.open("GET", D, !0);
				F.withCredentials = C._xhrWithCredentials;
				F.responseType = "arraybuffer";
				F.onload = function () {
				  var b = (F.status + "")[0];
				  "0" !== b && "2" !== b && "3" !== b ? C._emit("loaderror", null, "Failed loading audio file with status: " + F.status + ".") : j(F.response, C);
				};
				F.onerror = function () {
				  C._webAudio && (C._html5 = !0, C._webAudio = !1, C._sounds = [], delete f[D], C.load());
				};
				try {
				  F.send();
				} catch (G) {
				  F.onerror();
				}
			  }
			}
			return this;
		  }
		  this._emit("loaderror", null, "No codec support for selected audio sources.");
		}
	  },
	  play: function (b, d) {
		var e = this,
		  f = null;
		if ("number" === typeof b) f = b, b = null;else {
		  if ("string" === typeof b && "loaded" === e._state && !e._sprite[b]) return null;
		  if ("undefined" === typeof b) {
			b = "__default";
			for (var j = 0, m = 0; m < e._sounds.length; m++) e._sounds[m]._paused && !e._sounds[m]._ended && (j++, f = e._sounds[m]._id);
			1 === j ? b = null : f = null;
		  }
		}
		var n = f ? e._soundById(f) : e._inactiveSound();
		if (!n) return null;
		f && !b && (b = n._sprite || "__default");
		if ("loaded" !== e._state) {
		  n._sprite = b;
		  n._ended = !1;
		  var G = n._id;
		  e._queue.push({
			event: "play",
			action: function () {
			  e.play(G);
			}
		  });
		  return G;
		}
		if (f && !n._paused) return d || e._loadQueue("play"), n._id;
		e._webAudio && c._autoResume();
		var u = Math.max(0, 0 < n._seek ? n._seek : e._sprite[b][0] / 1E3),
		  H = Math.max(0, (e._sprite[b][0] + e._sprite[b][1]) / 1E3 - u),
		  M = 1E3 * H / Math.abs(n._rate);
		n._paused = !1;
		n._ended = !1;
		n._sprite = b;
		n._seek = u;
		n._start = e._sprite[b][0] / 1E3;
		n._stop = (e._sprite[b][0] + e._sprite[b][1]) / 1E3;
		n._loop = !(!n._loop && !e._sprite[b][2]);
		var N = n._node;
		if (e._webAudio) f = function () {
		  e._refreshBuffer(n);
		  N.gain.setValueAtTime(n._muted || e._muted ? 0 : n._volume, c.ctx.currentTime);
		  n._playStart = c.ctx.currentTime;
		  "undefined" === typeof N.bufferSource.start ? n._loop ? N.bufferSource.noteGrainOn(0, u, 86400) : N.bufferSource.noteGrainOn(0, u, H) : n._loop ? N.bufferSource.start(0, u, 86400) : N.bufferSource.start(0, u, H);
		  Infinity !== M && (e._endTimers[n._id] = setTimeout(e._ended.bind(e, n), M));
		  d || setTimeout(function () {
			e._emit("play", n._id);
		  }, 0);
		}, "running" === c.state ? f() : (e.once("resume", f), e._clearTimer(n._id));else {
		  var P = function () {
			  N.currentTime = u;
			  N.muted = n._muted || e._muted || c._muted || N.muted;
			  N.volume = n._volume * c.volume();
			  N.playbackRate = n._rate;
			  try {
				var f = N.play();
				if ("undefined" !== typeof Promise && f instanceof Promise) {
				  e._playLock = !0;
				  var j = function () {
					e._playLock = !1;
					d || e._emit("play", n._id);
				  };
				  f.then(j, j);
				} else d || e._emit("play", n._id);
				N.playbackRate = n._rate;
				N.paused ? e._emit("playerror", n._id, "Playback was unable to start. This is most commonly an issue on mobile devices where playback was not within a user interaction.") : "__default" !== b || n._loop ? e._endTimers[n._id] = setTimeout(e._ended.bind(e, n), M) : (e._endTimers[n._id] = function () {
				  e._ended(n);
				  N.removeEventListener("ended", e._endTimers[n._id], !1);
				}, N.addEventListener("ended", e._endTimers[n._id], !1));
			  } catch (m) {
				e._emit("playerror", n._id, m);
			  }
			},
			f = window && window.ejecta || !N.readyState && c._navigator.isCocoonJS;
		  if (3 <= N.readyState || f) P();else {
			var S = function () {
			  P();
			  N.removeEventListener(c._canPlayEvent, S, !1);
			};
			N.addEventListener(c._canPlayEvent, S, !1);
			e._clearTimer(n._id);
		  }
		}
		return n._id;
	  },
	  pause: function (b, c) {
		var d = this;
		if ("loaded" !== d._state || d._playLock) return d._queue.push({
		  event: "pause",
		  action: function () {
			d.pause(b);
		  }
		}), d;
		for (var e = d._getSoundIds(b), f = 0; f < e.length; f++) {
		  d._clearTimer(e[f]);
		  var j = d._soundById(e[f]);
		  if (j && !j._paused && (j._seek = d.seek(e[f]), j._rateSeek = 0, j._paused = !0, d._stopFade(e[f]), j._node)) if (d._webAudio) {
			if (!j._node.bufferSource) continue;
			"undefined" === typeof j._node.bufferSource.stop ? j._node.bufferSource.noteOff(0) : j._node.bufferSource.stop(0);
			d._cleanBuffer(j._node);
		  } else (!isNaN(j._node.duration) || Infinity === j._node.duration) && j._node.pause();
		  c || d._emit("pause", j ? j._id : null);
		}
		return d;
	  },
	  stop: function (b, c) {
		var d = this;
		if ("loaded" !== d._state) return d._queue.push({
		  event: "stop",
		  action: function () {
			d.stop(b);
		  }
		}), d;
		for (var e = d._getSoundIds(b), f = 0; f < e.length; f++) {
		  d._clearTimer(e[f]);
		  var j = d._soundById(e[f]);
		  if (j) {
			j._seek = j._start || 0;
			j._rateSeek = 0;
			j._paused = !0;
			j._ended = !0;
			d._stopFade(e[f]);
			if (j._node) if (d._webAudio) j._node.bufferSource && ("undefined" === typeof j._node.bufferSource.stop ? j._node.bufferSource.noteOff(0) : j._node.bufferSource.stop(0), d._cleanBuffer(j._node));else if (!isNaN(j._node.duration) || Infinity === j._node.duration) j._node.currentTime = j._start || 0, j._node.pause();
			c || d._emit("stop", j._id);
		  }
		}
		return d;
	  },
	  mute: function (b, d) {
		var e = this;
		if ("loaded" !== e._state) return e._queue.push({
		  event: "mute",
		  action: function () {
			e.mute(b, d);
		  }
		}), e;
		if ("undefined" === typeof d) if ("boolean" === typeof b) e._muted = b;else return e._muted;
		for (var f = e._getSoundIds(d), j = 0; j < f.length; j++) {
		  var m = e._soundById(f[j]);
		  m && (m._muted = b, m._interval && e._stopFade(m._id), e._webAudio && m._node ? m._node.gain.setValueAtTime(b ? 0 : m._volume, c.ctx.currentTime) : m._node && (m._node.muted = c._muted ? !0 : b), e._emit("mute", m._id));
		}
		return e;
	  },
	  volume: function () {
		var b = this,
		  d = arguments,
		  e,
		  f;
		if (0 === d.length) return b._volume;
		1 === d.length || 2 === d.length && "undefined" === typeof d[1] ? 0 <= b._getSoundIds().indexOf(d[0]) ? f = parseInt(d[0], 10) : e = parseFloat(d[0]) : 2 <= d.length && (e = parseFloat(d[0]), f = parseInt(d[1], 10));
		var j;
		if ("undefined" !== typeof e && 0 <= e && 1 >= e) {
		  if ("loaded" !== b._state) return b._queue.push({
			event: "volume",
			action: function () {
			  b.volume.apply(b, d);
			}
		  }), b;
		  "undefined" === typeof f && (b._volume = e);
		  f = b._getSoundIds(f);
		  for (var m = 0; m < f.length; m++) if (j = b._soundById(f[m])) j._volume = e, d[2] || b._stopFade(f[m]), b._webAudio && j._node && !j._muted ? j._node.gain.setValueAtTime(e, c.ctx.currentTime) : j._node && !j._muted && (j._node.volume = e * c.volume()), b._emit("volume", j._id);
		} else return (j = f ? b._soundById(f) : b._sounds[0]) ? j._volume : 0;
		return b;
	  },
	  fade: function (b, d, e, f) {
		var j = this;
		if ("loaded" !== j._state) return j._queue.push({
		  event: "fade",
		  action: function () {
			j.fade(b, d, e, f);
		  }
		}), j;
		j.volume(b, f);
		for (var m = j._getSoundIds(f), n = 0; n < m.length; n++) {
		  var G = j._soundById(m[n]);
		  if (G) {
			f || j._stopFade(m[n]);
			if (j._webAudio && !G._muted) {
			  var u = c.ctx.currentTime,
				H = u + e / 1E3;
			  G._volume = b;
			  G._node.gain.setValueAtTime(b, u);
			  G._node.gain.linearRampToValueAtTime(d, H);
			}
			j._startFadeInterval(G, b, d, e, m[n], "undefined" === typeof f);
		  }
		}
		return j;
	  },
	  _startFadeInterval: function (b, c, d, e, f, j) {
		var m = this,
		  n = c,
		  u = d - c;
		f = Math.abs(u / 0.01);
		f = Math.max(4, 0 < f ? e / f : e);
		var H = Date.now();
		b._fadeTo = d;
		b._interval = setInterval(function () {
		  var f = (Date.now() - H) / e;
		  H = Date.now();
		  n += u * f;
		  n = Math.max(0, n);
		  n = Math.min(1, n);
		  n = Math.round(100 * n) / 100;
		  m._webAudio ? b._volume = n : m.volume(n, b._id, !0);
		  j && (m._volume = n);
		  if (d < c && n <= d || d > c && n >= d) clearInterval(b._interval), b._interval = null, b._fadeTo = null, m.volume(d, b._id), m._emit("fade", b._id);
		}, f);
	  },
	  _stopFade: function (b) {
		var d = this._soundById(b);
		d && d._interval && (this._webAudio && d._node.gain.cancelScheduledValues(c.ctx.currentTime), clearInterval(d._interval), d._interval = null, this.volume(d._fadeTo, b), d._fadeTo = null, this._emit("fade", b));
		return this;
	  },
	  loop: function () {
		var b = arguments,
		  c,
		  d;
		if (0 === b.length) return this._loop;
		if (1 === b.length) {
		  if ("boolean" === typeof b[0]) this._loop = c = b[0];else return (b = this._soundById(parseInt(b[0], 10))) ? b._loop : !1;
		} else 2 === b.length && (c = b[0], d = parseInt(b[1], 10));
		d = this._getSoundIds(d);
		for (var e = 0; e < d.length; e++) if (b = this._soundById(d[e])) if (b._loop = c, this._webAudio && b._node && b._node.bufferSource && (b._node.bufferSource.loop = c)) b._node.bufferSource.loopStart = b._start || 0, b._node.bufferSource.loopEnd = b._stop;
		return this;
	  },
	  rate: function () {
		var b = this,
		  d = arguments,
		  e,
		  f;
		0 === d.length ? f = b._sounds[0]._id : 1 === d.length ? 0 <= b._getSoundIds().indexOf(d[0]) ? f = parseInt(d[0], 10) : e = parseFloat(d[0]) : 2 === d.length && (e = parseFloat(d[0]), f = parseInt(d[1], 10));
		var j;
		if ("number" === typeof e) {
		  if ("loaded" !== b._state) return b._queue.push({
			event: "rate",
			action: function () {
			  b.rate.apply(b, d);
			}
		  }), b;
		  "undefined" === typeof f && (b._rate = e);
		  f = b._getSoundIds(f);
		  for (var m = 0; m < f.length; m++) if (j = b._soundById(f[m])) {
			j._rateSeek = b.seek(f[m]);
			j._playStart = b._webAudio ? c.ctx.currentTime : j._playStart;
			j._rate = e;
			b._webAudio && j._node && j._node.bufferSource ? j._node.bufferSource.playbackRate.setValueAtTime(e, c.ctx.currentTime) : j._node && (j._node.playbackRate = e);
			var n = b.seek(f[m]),
			  n = 1E3 * ((b._sprite[j._sprite][0] + b._sprite[j._sprite][1]) / 1E3 - n) / Math.abs(j._rate);
			if (b._endTimers[f[m]] || !j._paused) b._clearTimer(f[m]), b._endTimers[f[m]] = setTimeout(b._ended.bind(b, j), n);
			b._emit("rate", j._id);
		  }
		} else return (j = b._soundById(f)) ? j._rate : b._rate;
		return b;
	  },
	  seek: function () {
		var b = this,
		  d = arguments,
		  e,
		  f;
		0 === d.length ? f = b._sounds[0]._id : 1 === d.length ? 0 <= b._getSoundIds().indexOf(d[0]) ? f = parseInt(d[0], 10) : b._sounds.length && (f = b._sounds[0]._id, e = parseFloat(d[0])) : 2 === d.length && (e = parseFloat(d[0]), f = parseInt(d[1], 10));
		if ("undefined" === typeof f) return b;
		if ("loaded" !== b._state) return b._queue.push({
		  event: "seek",
		  action: function () {
			b.seek.apply(b, d);
		  }
		}), b;
		var j = b._soundById(f);
		if (j) if ("number" === typeof e && 0 <= e) {
		  var m = b.playing(f);
		  m && b.pause(f, !0);
		  j._seek = e;
		  j._ended = !1;
		  b._clearTimer(f);
		  m && b.play(f, !0);
		  !b._webAudio && j._node && (j._node.currentTime = e);
		  if (m && !b._webAudio) {
			var n = function () {
			  b._playLock ? setTimeout(n, 0) : b._emit("seek", f);
			};
			setTimeout(n, 0);
		  } else b._emit("seek", f);
		} else return b._webAudio ? (e = b.playing(f) ? c.ctx.currentTime - j._playStart : 0, j._seek + ((j._rateSeek ? j._rateSeek - j._seek : 0) + e * Math.abs(j._rate))) : j._node.currentTime;
		return b;
	  },
	  playing: function (b) {
		if ("number" === typeof b) return (b = this._soundById(b)) ? !b._paused : !1;
		for (b = 0; b < this._sounds.length; b++) if (!this._sounds[b]._paused) return !0;
		return !1;
	  },
	  duration: function (b) {
		var c = this._duration;
		(b = this._soundById(b)) && (c = this._sprite[b._sprite][1] / 1E3);
		return c;
	  },
	  state: function () {
		return this._state;
	  },
	  unload: function () {
		for (var b = this._sounds, d = 0; d < b.length; d++) {
		  b[d]._paused || this.stop(b[d]._id);
		  this._webAudio || (/MSIE |Trident\//.test(c._navigator && c._navigator.userAgent) || (b[d]._node.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"), b[d]._node.removeEventListener("error", b[d]._errorFn, !1), b[d]._node.removeEventListener(c._canPlayEvent, b[d]._loadFn, !1));
		  delete b[d]._node;
		  this._clearTimer(b[d]._id);
		  var e = c._howls.indexOf(this);
		  0 <= e && c._howls.splice(e, 1);
		}
		b = !0;
		for (d = 0; d < c._howls.length; d++) if (c._howls[d]._src === this._src) {
		  b = !1;
		  break;
		}
		f && b && delete f[this._src];
		c.noAudio = !1;
		this._state = "unloaded";
		this._sounds = [];
		return null;
	  },
	  on: function (b, c, d, e) {
		b = this["_on" + b];
		"function" === typeof c && b.push(e ? {
		  id: d,
		  fn: c,
		  once: e
		} : {
		  id: d,
		  fn: c
		});
		return this;
	  },
	  off: function (b, c, d) {
		var e = this["_on" + b],
		  f = 0;
		"number" === typeof c && (d = c, c = null);
		if (c || d) for (f = 0; f < e.length; f++) {
		  if (b = d === e[f].id, c === e[f].fn && b || !c && b) {
			e.splice(f, 1);
			break;
		  }
		} else if (b) this["_on" + b] = [];else {
		  c = Object.keys(this);
		  for (f = 0; f < c.length; f++) 0 === c[f].indexOf("_on") && Array.isArray(this[c[f]]) && (this[c[f]] = []);
		}
		return this;
	  },
	  once: function (b, c, d) {
		this.on(b, c, d, 1);
		return this;
	  },
	  _emit: function (b, c, d) {
		for (var e = this["_on" + b], f = e.length - 1; 0 <= f; f--) if (!e[f].id || e[f].id === c || "load" === b) setTimeout(function (b) {
		  b.call(this, c, d);
		}.bind(this, e[f].fn), 0), e[f].once && this.off(b, e[f].fn, e[f].id);
		this._loadQueue(b);
		return this;
	  },
	  _loadQueue: function (b) {
		if (0 < this._queue.length) {
		  var c = this._queue[0];
		  c.event === b && (this._queue.shift(), this._loadQueue());
		  b || c.action();
		}
		return this;
	  },
	  _ended: function (b) {
		var d = b._sprite;
		if (!this._webAudio && b._node && !b._node.paused && !b._node.ended && b._node.currentTime < b._stop) return setTimeout(this._ended.bind(this, b), 100), this;
		d = !(!b._loop && !this._sprite[d][2]);
		this._emit("end", b._id);
		!this._webAudio && d && this.stop(b._id, !0).play(b._id);
		if (this._webAudio && d) {
		  this._emit("play", b._id);
		  b._seek = b._start || 0;
		  b._rateSeek = 0;
		  b._playStart = c.ctx.currentTime;
		  var e = 1E3 * (b._stop - b._start) / Math.abs(b._rate);
		  this._endTimers[b._id] = setTimeout(this._ended.bind(this, b), e);
		}
		this._webAudio && !d && (b._paused = !0, b._ended = !0, b._seek = b._start || 0, b._rateSeek = 0, this._clearTimer(b._id), this._cleanBuffer(b._node), c._autoSuspend());
		!this._webAudio && !d && this.stop(b._id);
		return this;
	  },
	  _clearTimer: function (b) {
		if (this._endTimers[b]) {
		  if ("function" !== typeof this._endTimers[b]) clearTimeout(this._endTimers[b]);else {
			var c = this._soundById(b);
			c && c._node && c._node.removeEventListener("ended", this._endTimers[b], !1);
		  }
		  delete this._endTimers[b];
		}
		return this;
	  },
	  _soundById: function (b) {
		for (var c = 0; c < this._sounds.length; c++) if (b === this._sounds[c]._id) return this._sounds[c];
		return null;
	  },
	  _inactiveSound: function () {
		this._drain();
		for (var b = 0; b < this._sounds.length; b++) if (this._sounds[b]._ended) return this._sounds[b].reset();
		return new e(this);
	  },
	  _drain: function () {
		var b = this._pool,
		  c = 0,
		  d = 0;
		if (!(this._sounds.length < b)) {
		  for (d = 0; d < this._sounds.length; d++) this._sounds[d]._ended && c++;
		  for (d = this._sounds.length - 1; 0 <= d && !(c <= b); d--) this._sounds[d]._ended && (this._webAudio && this._sounds[d]._node && this._sounds[d]._node.disconnect(0), this._sounds.splice(d, 1), c--);
		}
	  },
	  _getSoundIds: function (b) {
		if ("undefined" === typeof b) {
		  b = [];
		  for (var c = 0; c < this._sounds.length; c++) b.push(this._sounds[c]._id);
		  return b;
		}
		return [b];
	  },
	  _refreshBuffer: function (b) {
		b._node.bufferSource = c.ctx.createBufferSource();
		b._node.bufferSource.buffer = f[this._src];
		b._panner ? b._node.bufferSource.connect(b._panner) : b._node.bufferSource.connect(b._node);
		if (b._node.bufferSource.loop = b._loop) b._node.bufferSource.loopStart = b._start || 0, b._node.bufferSource.loopEnd = b._stop;
		b._node.bufferSource.playbackRate.setValueAtTime(b._rate, c.ctx.currentTime);
		return this;
	  },
	  _cleanBuffer: function (b) {
		if (c._scratchBuffer) {
		  b.bufferSource.onended = null;
		  b.bufferSource.disconnect(0);
		  try {
			b.bufferSource.buffer = c._scratchBuffer;
		  } catch (d) {}
		}
		b.bufferSource = null;
		return this;
	  }
	};
	var e = function (b) {
	  this._parent = b;
	  this.init();
	};
	e.prototype = {
	  init: function () {
		var b = this._parent;
		this._muted = b._muted;
		this._loop = b._loop;
		this._volume = b._volume;
		this._rate = b._rate;
		this._seek = 0;
		this._ended = this._paused = !0;
		this._sprite = "__default";
		this._id = ++c._counter;
		b._sounds.push(this);
		this.create();
		return this;
	  },
	  create: function () {
		var b = this._parent,
		  d = c._muted || this._muted || this._parent._muted ? 0 : this._volume;
		b._webAudio ? (this._node = "undefined" === typeof c.ctx.createGain ? c.ctx.createGainNode() : c.ctx.createGain(), this._node.gain.setValueAtTime(d, c.ctx.currentTime), this._node.paused = !0, this._node.connect(c.masterGain)) : (this._node = new Audio(), this._errorFn = this._errorListener.bind(this), this._node.addEventListener("error", this._errorFn, !1), this._loadFn = this._loadListener.bind(this), this._node.addEventListener(c._canPlayEvent, this._loadFn, !1), this._node.src = b._src, this._node.preload = "auto", this._node.volume = d * c.volume(), this._node.load());
		return this;
	  },
	  reset: function () {
		var b = this._parent;
		this._muted = b._muted;
		this._loop = b._loop;
		this._volume = b._volume;
		this._rate = b._rate;
		this._rateSeek = this._seek = 0;
		this._ended = this._paused = !0;
		this._sprite = "__default";
		this._id = ++c._counter;
		return this;
	  },
	  _errorListener: function () {
		this._parent._emit("loaderror", this._id, this._node.error ? this._node.error.code : 0);
		this._node.removeEventListener("error", this._errorFn, !1);
	  },
	  _loadListener: function () {
		var b = this._parent;
		b._duration = Math.ceil(10 * this._node.duration) / 10;
		0 === Object.keys(b._sprite).length && (b._sprite = {
		  __default: [0, 1E3 * b._duration]
		});
		"loaded" !== b._state && (b._state = "loaded", b._emit("load"), b._loadQueue());
		this._node.removeEventListener(c._canPlayEvent, this._loadFn, !1);
	  }
	};
	var f = {},
	  j = function (b, d) {
		c.ctx.decodeAudioData(b, function (b) {
		  b && 0 < d._sounds.length && (f[d._src] = b, n(d, b));
		}, function () {
		  d._emit("loaderror", null, "Decoding audio data failed.");
		});
	  },
	  n = function (b, c) {
		c && !b._duration && (b._duration = c.duration);
		0 === Object.keys(b._sprite).length && (b._sprite = {
		  __default: [0, 1E3 * b._duration]
		});
		"loaded" !== b._state && (b._state = "loaded", b._emit("load"), b._loadQueue());
	  },
	  m = function () {
		try {
		  "undefined" !== typeof AudioContext ? c.ctx = new AudioContext() : "undefined" !== typeof webkitAudioContext ? c.ctx = new webkitAudioContext() : c.usingWebAudio = !1;
		} catch (b) {
		  c.usingWebAudio = !1;
		}
		var d = /iP(hone|od|ad)/.test(c._navigator && c._navigator.platform),
		  e = c._navigator && c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
		  e = e ? parseInt(e[1], 10) : null;
		if (d && e && 9 > e && (d = /safari/.test(c._navigator && c._navigator.userAgent.toLowerCase()), c._navigator && c._navigator.standalone && !d || c._navigator && !c._navigator.standalone && !d)) c.usingWebAudio = !1;
		c.usingWebAudio && (c.masterGain = "undefined" === typeof c.ctx.createGain ? c.ctx.createGainNode() : c.ctx.createGain(), c.masterGain.gain.setValueAtTime(c._muted ? 0 : 1, c.ctx.currentTime), c.masterGain.connect(c.ctx.destination));
		c._setup();
	  };
	"function" === typeof define && define.amd && define([], function () {
	  return {
		Howler: c,
		Howl: d
	  };
	});
	"undefined" !== typeof exports && (exports.Howler = c, exports.Howl = d);
	"undefined" !== typeof window ? (window.HowlerGlobal = b, window.Howler = c, window.Howl = d, window.Sound = e) : "undefined" !== typeof global && (global.HowlerGlobal = b, global.Howler = c, global.Howl = d, global.Sound = e);
  })();
  (function () {
	HowlerGlobal.prototype._pos = [0, 0, 0];
	HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0];
	HowlerGlobal.prototype.stereo = function (b) {
	  if (!this.ctx || !this.ctx.listener) return this;
	  for (var c = this._howls.length - 1; 0 <= c; c--) this._howls[c].stereo(b);
	  return this;
	};
	HowlerGlobal.prototype.pos = function (b, c, d) {
	  if (!this.ctx || !this.ctx.listener) return this;
	  c = "number" !== typeof c ? this._pos[1] : c;
	  d = "number" !== typeof d ? this._pos[2] : d;
	  if ("number" === typeof b) this._pos = [b, c, d], "undefined" !== typeof this.ctx.listener.positionX ? (this.ctx.listener.positionX.setTargetAtTime(this._pos[0], Howler.ctx.currentTime, 0.1), this.ctx.listener.positionY.setTargetAtTime(this._pos[1], Howler.ctx.currentTime, 0.1), this.ctx.listener.positionZ.setTargetAtTime(this._pos[2], Howler.ctx.currentTime, 0.1)) : this.ctx.listener.setPosition(this._pos[0], this._pos[1], this._pos[2]);else return this._pos;
	  return this;
	};
	HowlerGlobal.prototype.orientation = function (b, c, d, e, g, s) {
	  if (!this.ctx || !this.ctx.listener) return this;
	  var A = this._orientation;
	  c = "number" !== typeof c ? A[1] : c;
	  d = "number" !== typeof d ? A[2] : d;
	  e = "number" !== typeof e ? A[3] : e;
	  g = "number" !== typeof g ? A[4] : g;
	  s = "number" !== typeof s ? A[5] : s;
	  if ("number" === typeof b) this._orientation = [b, c, d, e, g, s], "undefined" !== typeof this.ctx.listener.forwardX ? (this.ctx.listener.forwardX.setTargetAtTime(b, Howler.ctx.currentTime, 0.1), this.ctx.listener.forwardY.setTargetAtTime(c, Howler.ctx.currentTime, 0.1), this.ctx.listener.forwardZ.setTargetAtTime(d, Howler.ctx.currentTime, 0.1), this.ctx.listener.upX.setTargetAtTime(b, Howler.ctx.currentTime, 0.1), this.ctx.listener.upY.setTargetAtTime(c, Howler.ctx.currentTime, 0.1), this.ctx.listener.upZ.setTargetAtTime(d, Howler.ctx.currentTime, 0.1)) : this.ctx.listener.setOrientation(b, c, d, e, g, s);else return A;
	  return this;
	};
	var b = Howl.prototype.init;
	Howl.prototype.init = function (c) {
	  this._orientation = c.orientation || [1, 0, 0];
	  this._stereo = c.stereo || null;
	  this._pos = c.pos || null;
	  this._pannerAttr = {
		coneInnerAngle: "undefined" !== typeof c.coneInnerAngle ? c.coneInnerAngle : 360,
		coneOuterAngle: "undefined" !== typeof c.coneOuterAngle ? c.coneOuterAngle : 360,
		coneOuterGain: "undefined" !== typeof c.coneOuterGain ? c.coneOuterGain : 0,
		distanceModel: "undefined" !== typeof c.distanceModel ? c.distanceModel : "inverse",
		maxDistance: "undefined" !== typeof c.maxDistance ? c.maxDistance : 1E4,
		panningModel: "undefined" !== typeof c.panningModel ? c.panningModel : "HRTF",
		refDistance: "undefined" !== typeof c.refDistance ? c.refDistance : 1,
		rolloffFactor: "undefined" !== typeof c.rolloffFactor ? c.rolloffFactor : 1
	  };
	  this._onstereo = c.onstereo ? [{
		fn: c.onstereo
	  }] : [];
	  this._onpos = c.onpos ? [{
		fn: c.onpos
	  }] : [];
	  this._onorientation = c.onorientation ? [{
		fn: c.onorientation
	  }] : [];
	  return b.call(this, c);
	};
	Howl.prototype.stereo = function (b, c) {
	  var d = this;
	  if (!d._webAudio) return d;
	  if ("loaded" !== d._state) return d._queue.push({
		event: "stereo",
		action: function () {
		  d.stereo(b, c);
		}
	  }), d;
	  var m = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
	  if ("undefined" === typeof c) if ("number" === typeof b) d._stereo = b, d._pos = [b, 0, 0];else return d._stereo;
	  for (var g = d._getSoundIds(c), s = 0; s < g.length; s++) {
		var A = d._soundById(g[s]);
		if (A) if ("number" === typeof b) A._stereo = b, A._pos = [b, 0, 0], A._node && (A._pannerAttr.panningModel = "equalpower", (!A._panner || !A._panner.pan) && e(A, m), "spatial" === m ? (A._panner.positionX.setValueAtTime(b, Howler.ctx.currentTime), A._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), A._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : A._panner.pan.setValueAtTime(b, Howler.ctx.currentTime)), d._emit("stereo", A._id);else return A._stereo;
	  }
	  return d;
	};
	Howl.prototype.pos = function (b, c, d, m) {
	  var g = this;
	  if (!g._webAudio) return g;
	  if ("loaded" !== g._state) return g._queue.push({
		event: "pos",
		action: function () {
		  g.pos(b, c, d, m);
		}
	  }), g;
	  c = "number" !== typeof c ? 0 : c;
	  d = "number" !== typeof d ? -0.5 : d;
	  if ("undefined" === typeof m) if ("number" === typeof b) g._pos = [b, c, d];else return g._pos;
	  for (var s = g._getSoundIds(m), A = 0; A < s.length; A++) {
		var B = g._soundById(s[A]);
		if (B) if ("number" === typeof b) B._pos = [b, c, d], B._node && ((!B._panner || B._panner.pan) && e(B, "spatial"), B._panner.positionX.setValueAtTime(b, Howler.ctx.currentTime), B._panner.positionY.setValueAtTime(c, Howler.ctx.currentTime), B._panner.positionZ.setValueAtTime(d, Howler.ctx.currentTime)), g._emit("pos", B._id);else return B._pos;
	  }
	  return g;
	};
	Howl.prototype.orientation = function (b, c, d, m) {
	  var g = this;
	  if (!g._webAudio) return g;
	  if ("loaded" !== g._state) return g._queue.push({
		event: "orientation",
		action: function () {
		  g.orientation(b, c, d, m);
		}
	  }), g;
	  c = "number" !== typeof c ? g._orientation[1] : c;
	  d = "number" !== typeof d ? g._orientation[2] : d;
	  if ("undefined" === typeof m) if ("number" === typeof b) g._orientation = [b, c, d];else return g._orientation;
	  for (var s = g._getSoundIds(m), A = 0; A < s.length; A++) {
		var B = g._soundById(s[A]);
		if (B) if ("number" === typeof b) B._orientation = [b, c, d], B._node && (B._panner || (B._pos || (B._pos = g._pos || [0, 0, -0.5]), e(B, "spatial")), B._panner.orientationX.setValueAtTime(b, Howler.ctx.currentTime), B._panner.orientationY.setValueAtTime(c, Howler.ctx.currentTime), B._panner.orientationZ.setValueAtTime(d, Howler.ctx.currentTime)), g._emit("orientation", B._id);else return B._orientation;
	  }
	  return g;
	};
	Howl.prototype.pannerAttr = function () {
	  var b = arguments,
		c,
		d;
	  if (!this._webAudio) return this;
	  if (0 === b.length) return this._pannerAttr;
	  if (1 === b.length) {
		if ("object" === typeof b[0]) c = b[0], "undefined" === typeof d && (c.pannerAttr || (c.pannerAttr = {
		  coneInnerAngle: c.coneInnerAngle,
		  coneOuterAngle: c.coneOuterAngle,
		  coneOuterGain: c.coneOuterGain,
		  distanceModel: c.distanceModel,
		  maxDistance: c.maxDistance,
		  refDistance: c.refDistance,
		  rolloffFactor: c.rolloffFactor,
		  panningModel: c.panningModel
		}), this._pannerAttr = {
		  coneInnerAngle: "undefined" !== typeof c.pannerAttr.coneInnerAngle ? c.pannerAttr.coneInnerAngle : this._coneInnerAngle,
		  coneOuterAngle: "undefined" !== typeof c.pannerAttr.coneOuterAngle ? c.pannerAttr.coneOuterAngle : this._coneOuterAngle,
		  coneOuterGain: "undefined" !== typeof c.pannerAttr.coneOuterGain ? c.pannerAttr.coneOuterGain : this._coneOuterGain,
		  distanceModel: "undefined" !== typeof c.pannerAttr.distanceModel ? c.pannerAttr.distanceModel : this._distanceModel,
		  maxDistance: "undefined" !== typeof c.pannerAttr.maxDistance ? c.pannerAttr.maxDistance : this._maxDistance,
		  refDistance: "undefined" !== typeof c.pannerAttr.refDistance ? c.pannerAttr.refDistance : this._refDistance,
		  rolloffFactor: "undefined" !== typeof c.pannerAttr.rolloffFactor ? c.pannerAttr.rolloffFactor : this._rolloffFactor,
		  panningModel: "undefined" !== typeof c.pannerAttr.panningModel ? c.pannerAttr.panningModel : this._panningModel
		});else return (b = this._soundById(parseInt(b[0], 10))) ? b._pannerAttr : this._pannerAttr;
	  } else 2 === b.length && (c = b[0], d = parseInt(b[1], 10));
	  d = this._getSoundIds(d);
	  for (var m = 0; m < d.length; m++) if (b = this._soundById(d[m])) {
		var g = b._pannerAttr,
		  g = {
			coneInnerAngle: "undefined" !== typeof c.coneInnerAngle ? c.coneInnerAngle : g.coneInnerAngle,
			coneOuterAngle: "undefined" !== typeof c.coneOuterAngle ? c.coneOuterAngle : g.coneOuterAngle,
			coneOuterGain: "undefined" !== typeof c.coneOuterGain ? c.coneOuterGain : g.coneOuterGain,
			distanceModel: "undefined" !== typeof c.distanceModel ? c.distanceModel : g.distanceModel,
			maxDistance: "undefined" !== typeof c.maxDistance ? c.maxDistance : g.maxDistance,
			refDistance: "undefined" !== typeof c.refDistance ? c.refDistance : g.refDistance,
			rolloffFactor: "undefined" !== typeof c.rolloffFactor ? c.rolloffFactor : g.rolloffFactor,
			panningModel: "undefined" !== typeof c.panningModel ? c.panningModel : g.panningModel
		  },
		  s = b._panner;
		s ? (s.coneInnerAngle = g.coneInnerAngle, s.coneOuterAngle = g.coneOuterAngle, s.coneOuterGain = g.coneOuterGain, s.distanceModel = g.distanceModel, s.maxDistance = g.maxDistance, s.refDistance = g.refDistance, s.rolloffFactor = g.rolloffFactor, s.panningModel = g.panningModel) : (b._pos || (b._pos = this._pos || [0, 0, -0.5]), e(b, "spatial"));
	  }
	  return this;
	};
	var c = Sound.prototype.init;
	Sound.prototype.init = function () {
	  var b = this._parent;
	  this._orientation = b._orientation;
	  this._stereo = b._stereo;
	  this._pos = b._pos;
	  this._pannerAttr = b._pannerAttr;
	  c.call(this);
	  this._stereo ? b.stereo(this._stereo) : this._pos && b.pos(this._pos[0], this._pos[1], this._pos[2], this._id);
	};
	var d = Sound.prototype.reset;
	Sound.prototype.reset = function () {
	  var b = this._parent;
	  this._orientation = b._orientation;
	  this._pos = b._pos;
	  this._pannerAttr = b._pannerAttr;
	  return d.call(this);
	};
	var e = function (b, c) {
	  "spatial" === (c || "spatial") ? (b._panner = Howler.ctx.createPanner(), b._panner.coneInnerAngle = b._pannerAttr.coneInnerAngle, b._panner.coneOuterAngle = b._pannerAttr.coneOuterAngle, b._panner.coneOuterGain = b._pannerAttr.coneOuterGain, b._panner.distanceModel = b._pannerAttr.distanceModel, b._panner.maxDistance = b._pannerAttr.maxDistance, b._panner.refDistance = b._pannerAttr.refDistance, b._panner.rolloffFactor = b._pannerAttr.rolloffFactor, b._panner.panningModel = b._pannerAttr.panningModel, b._panner.positionX.setValueAtTime(b._pos[0], Howler.ctx.currentTime), b._panner.positionY.setValueAtTime(b._pos[1], Howler.ctx.currentTime), b._panner.positionZ.setValueAtTime(b._pos[2], Howler.ctx.currentTime), b._panner.orientationX.setValueAtTime(b._orientation[0], Howler.ctx.currentTime), b._panner.orientationY.setValueAtTime(b._orientation[1], Howler.ctx.currentTime), b._panner.orientationZ.setValueAtTime(b._orientation[2], Howler.ctx.currentTime)) : (b._panner = Howler.ctx.createStereoPanner(), b._panner.pan.setValueAtTime(b._stereo, Howler.ctx.currentTime));
	  b._panner.connect(b._node);
	  b._paused || b._parent.pause(b._id, !0).play(b._id, !0);
	};
  })();
  (function (b) {
	Number.prototype.map = function (b, c, d, e) {
	  return d + (e - d) * ((this - b) / (c - b));
	};
	Number.prototype.limit = function (b, c) {
	  return Math.min(c, Math.max(b, this));
	};
	Number.prototype.round = function (b) {
	  b = Math.pow(10, b || 0);
	  return Math.round(this * b) / b;
	};
	Number.prototype.floor = function () {
	  return Math.floor(this);
	};
	Number.prototype.ceil = function () {
	  return Math.ceil(this);
	};
	Number.prototype.toInt = function () {
	  return this | 0;
	};
	Number.prototype.toRad = function () {
	  return this / 180 * Math.PI;
	};
	Number.prototype.toDeg = function () {
	  return 180 * this / Math.PI;
	};
	Array.prototype.erase = function (b) {
	  for (var c = this.length; c--;) this[c] === b && this.splice(c, 1);
	  return this;
	};
	Array.prototype.random = function () {
	  return this[Math.floor(Math.random() * this.length)];
	};
	Function.prototype.bind = Function.prototype.bind || function (b) {
	  if ("function" !== typeof this) throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
	  var c = Array.prototype.slice.call(arguments, 1),
		d = this,
		e = function () {},
		f = function () {
		  return d.apply(this instanceof e && b ? this : b, c.concat(Array.prototype.slice.call(arguments)));
		};
	  e.prototype = this.prototype;
	  f.prototype = new e();
	  return f;
	};
	b.ig = {
	  game: null,
	  debug: null,
	  version: "1.23",
	  global: b,
	  modules: {},
	  resources: [],
	  ready: !1,
	  baked: !1,
	  nocache: "",
	  ua: {},
	  prefix: b.ImpactPrefix || "",
	  lib: "lib/",
	  _current: null,
	  _loadQueue: [],
	  _waitForOnload: 0,
	  $: function (b) {
		return "#" == b.charAt(0) ? document.getElementById(b.substr(1)) : document.getElementsByTagName(b);
	  },
	  $new: function (b) {
		return document.createElement(b);
	  },
	  copy: function (b) {
		if (!b || "object" != typeof b || b instanceof HTMLElement || b instanceof ig.Class) return b;
		if (b instanceof Array) for (var c = [], d = 0, e = b.length; d < e; d++) c[d] = ig.copy(b[d]);else for (d in c = {}, b) c[d] = ig.copy(b[d]);
		return c;
	  },
	  merge: function (b, c) {
		for (var d in c) {
		  var e = c[d];
		  if ("object" != typeof e || e instanceof HTMLElement || e instanceof ig.Class || null === e) b[d] = e;else {
			if (!b[d] || "object" != typeof b[d]) b[d] = e instanceof Array ? [] : {};
			ig.merge(b[d], e);
		  }
		}
		return b;
	  },
	  ksort: function (b) {
		if (!b || "object" != typeof b) return [];
		var c = [],
		  d = [],
		  e;
		for (e in b) c.push(e);
		c.sort();
		for (e = 0; e < c.length; e++) d.push(b[c[e]]);
		return d;
	  },
	  setVendorAttribute: function (b, c, d) {
		var e = c.charAt(0).toUpperCase() + c.substr(1);
		b[c] = "undefined" !== typeof b.imageSmoothingEnabled ? b["ms" + e] = b["moz" + e] = b["o" + e] = d : b["ms" + e] = b["moz" + e] = b["webkit" + e] = b["o" + e] = d;
	  },
	  getVendorAttribute: function (b, c) {
		var d = c.charAt(0).toUpperCase() + c.substr(1);
		return "undefined" !== typeof b.imageSmoothingEnabled ? b[c] || b["ms" + d] || b["moz" + d] || b["o" + d] : b[c] || b["ms" + d] || b["moz" + d] || b["webkit" + d] || b["o" + d];
	  },
	  normalizeVendorAttribute: function (b, c) {
		var d = ig.getVendorAttribute(b, c);
		!b[c] && d && (b[c] = d);
	  },
	  getImagePixels: function (b, c, d, e, f) {
		var j = ig.$new("canvas");
		j.width = b.width;
		j.height = b.height;
		var n = j.getContext("2d");
		ig.System.SCALE.CRISP(j, n);
		var F = ig.getVendorAttribute(n, "backingStorePixelRatio") || 1;
		ig.normalizeVendorAttribute(n, "getImageDataHD");
		var G = b.width / F,
		  u = b.height / F;
		j.width = Math.ceil(G);
		j.height = Math.ceil(u);
		n.drawImage(b, 0, 0, G, u);
		return 1 === F ? n.getImageData(c, d, e, f) : n.getImageDataHD(c, d, e, f);
	  },
	  module: function (b) {
		if (ig._current) throw "Module '" + ig._current.name + "' defines nothing";
		if (ig.modules[b] && ig.modules[b].body) throw "Module '" + b + "' is already defined";
		ig._current = {
		  name: b,
		  requires: [],
		  loaded: !1,
		  body: null
		};
		ig.modules[b] = ig._current;
		ig._loadQueue.push(ig._current);
		return ig;
	  },
	  requires: function () {
		ig._current.requires = Array.prototype.slice.call(arguments);
		return ig;
	  },
	  defines: function (b) {
		ig._current.body = b;
		ig._current = null;
		ig._initDOMReady();
	  },
	  addResource: function (b) {
		ig.resources.push(b);
	  },
	  setNocache: function (b) {
		ig.nocache = b ? "?" + Date.now() : "";
	  },
	  log: function () {},
	  assert: function () {},
	  show: function () {},
	  mark: function () {},
	  _loadScript: function (b, c) {
		ig.modules[b] = {
		  name: b,
		  requires: [],
		  loaded: !1,
		  body: null
		};
		ig._waitForOnload++;
		var d = ig.prefix + ig.lib + b.replace(/\./g, "/") + ".js" + ig.nocache,
		  e = ig.$new("script");
		e.type = "text/javascript";
		e.src = d;
		e.onload = function () {
		  ig._waitForOnload--;
		  ig._execModules();
		};
		e.onerror = function () {
		  throw "Failed to load module " + b + " at " + d + " required from " + c;
		};
		ig.$("head")[0].appendChild(e);
	  },
	  _execModules: function () {
		for (var b = !1, c = 0; c < ig._loadQueue.length; c++) {
		  for (var d = ig._loadQueue[c], e = !0, f = 0; f < d.requires.length; f++) {
			var j = d.requires[f];
			ig.modules[j] ? ig.modules[j].loaded || (e = !1) : (e = !1, ig._loadScript(j, d.name));
		  }
		  e && d.body && (ig._loadQueue.splice(c, 1), d.loaded = !0, d.body(), b = !0, c--);
		}
		if (b) ig._execModules();else if (!ig.baked && 0 == ig._waitForOnload && 0 != ig._loadQueue.length) {
		  b = [];
		  for (c = 0; c < ig._loadQueue.length; c++) {
			e = [];
			j = ig._loadQueue[c].requires;
			for (f = 0; f < j.length; f++) d = ig.modules[j[f]], (!d || !d.loaded) && e.push(j[f]);
			b.push(ig._loadQueue[c].name + " (requires: " + e.join(", ") + ")");
		  }
		  throw "Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n" + b.join("\n");
		}
	  },
	  _DOMReady: function () {
		if (!ig.modules["dom.ready"].loaded) {
		  if (!document.body) return setTimeout(ig._DOMReady, 13);
		  ig.modules["dom.ready"].loaded = !0;
		  ig._waitForOnload--;
		  ig._execModules();
		}
		return 0;
	  },
	  _boot: function () {
		document.location.href.match(/\?nocache/) && ig.setNocache(!0);
		ig.ua.pixelRatio = b.devicePixelRatio || 1;
		ig.ua.viewport = {
		  width: b.innerWidth,
		  height: b.innerHeight
		};
		ig.ua.screen = {
		  width: b.screen.availWidth * ig.ua.pixelRatio,
		  height: b.screen.availHeight * ig.ua.pixelRatio
		};
		ig.ua.iPhone = /iPhone/i.test(navigator.userAgent);
		ig.ua.iPhone4 = ig.ua.iPhone && 2 == ig.ua.pixelRatio;
		ig.ua.iPad = /iPad/i.test(navigator.userAgent);
		ig.ua.android = /android/i.test(navigator.userAgent);
		ig.ua.winPhone = /Windows Phone/i.test(navigator.userAgent);
		ig.ua.is_uiwebview = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
		ig.ua.is_safari_or_uiwebview = /(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
		ig.ua.iOS = ig.ua.iPhone || ig.ua.iPad;
		ig.ua.iOS6_tag = /OS 6_/i.test(navigator.userAgent);
		ig.ua.iOS6 = (ig.ua.iPhone || ig.ua.iPad) && ig.ua.iOS6_tag;
		ig.ua.iOSgt5 = ig.ua.iOS && 5 < parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
		ig.ua.HTCONE = /HTC_One/i.test(navigator.userAgent);
		ig.ua.winPhone = /Windows Phone/i.test(navigator.userAgent);
		ig.ua.Kindle = /Silk/i.test(navigator.userAgent);
		ig.ua.touchDevice = "ontouchstart" in b || b.navigator.msMaxTouchPoints;
		ig.ua.mobile = ig.ua.iOS || ig.ua.android || ig.ua.iOS6 || ig.ua.winPhone || ig.ua.Kindle || /mobile/i.test(navigator.userAgent);
	  },
	  _initDOMReady: function () {
		ig.modules["dom.ready"] ? ig._execModules() : (ig._boot(), ig.modules["dom.ready"] = {
		  requires: [],
		  loaded: !1,
		  body: null
		}, ig._waitForOnload++, "complete" === document.readyState ? ig._DOMReady() : (document.addEventListener("DOMContentLoaded", ig._DOMReady, !1), b.addEventListener("load", ig._DOMReady, !1)));
	  }
	};
	ig.normalizeVendorAttribute(b, "requestAnimationFrame");
	if (b.requestAnimationFrame) {
	  var c = 1,
		d = {};
	  b.ig.setAnimation = function (e, f) {
		var j = c++;
		d[j] = !0;
		var n = function () {
		  d[j] && (b.requestAnimationFrame(n, f), e());
		};
		b.requestAnimationFrame(n, f);
		return j;
	  };
	  b.ig.clearAnimation = function (b) {
		delete d[b];
	  };
	} else b.ig.setAnimation = function (c) {
	  return b.setInterval(c, 1E3 / 60);
	}, b.ig.clearAnimation = function (c) {
	  b.clearInterval(c);
	};
	var e = !1,
	  f = /xyz/.test(function () {
		xyz;
	  }) ? /\bparent\b/ : /.*/,
	  j = 0;
	b.ig.Class = function () {};
	var n = function (b) {
	  var c = this.prototype,
		d = {},
		e;
	  for (e in b) "function" == typeof b[e] && "function" == typeof c[e] && f.test(b[e]) ? (d[e] = c[e], c[e] = function (b, c) {
		return function () {
		  var e = this.parent;
		  this.parent = d[b];
		  var f = c.apply(this, arguments);
		  this.parent = e;
		  return f;
		};
	  }(e, b[e])) : c[e] = b[e];
	};
	b.ig.Class.extend = function (c) {
	  function d() {
		if (!e) {
		  if (this.staticInstantiate) {
			var b = this.staticInstantiate.apply(this, arguments);
			if (b) return b;
		  }
		  for (var c in this) "object" == typeof this[c] && (this[c] = ig.copy(this[c]));
		  this.init && this.init.apply(this, arguments);
		}
		return this;
	  }
	  var s = this.prototype;
	  e = !0;
	  var A = new this();
	  e = !1;
	  for (var B in c) A[B] = "function" == typeof c[B] && "function" == typeof s[B] && f.test(c[B]) ? function (b, c) {
		return function () {
		  var d = this.parent;
		  this.parent = s[b];
		  var e = c.apply(this, arguments);
		  this.parent = d;
		  return e;
		};
	  }(B, c[B]) : c[B];
	  d.prototype = A;
	  d.prototype.constructor = d;
	  d.extend = b.ig.Class.extend;
	  d.inject = n;
	  d.classId = A.classId = ++j;
	  return d;
	};
	b.ImpactMixin && ig.merge(ig, b.ImpactMixin);
  })(window);
  ig.baked = !0;
  ig.module("impact.image").defines(function () {
	ig.Image = ig.Class.extend({
	  data: null,
	  width: 0,
	  height: 0,
	  loaded: !1,
	  failed: !1,
	  loadCallback: null,
	  path: "",
	  staticInstantiate: function (b) {
		return ig.Image.cache[b] || null;
	  },
	  init: function (b) {
		this.path = b;
		this.load();
	  },
	  load: function (b) {
		this.loaded ? b && b(this.path, !0) : (!this.loaded && ig.ready ? (this.loadCallback = b || null, this.data = new Image(), this.data.onload = this.onload.bind(this), this.data.onerror = this.onerror.bind(this), this.data.src = ig.prefix + this.path + ig.nocache) : ig.addResource(this), ig.Image.cache[this.path] = this);
	  },
	  reload: function () {
		this.loaded = !1;
		this.data = new Image();
		this.data.onload = this.onload.bind(this);
		this.data.src = this.path + "?" + Date.now();
	  },
	  onload: function () {
		this.width = this.data.width;
		this.height = this.data.height;
		this.loaded = !0;
		1 != ig.system.scale && this.resize(ig.system.scale);
		this.loadCallback && this.loadCallback(this.path, !0);
	  },
	  onerror: function () {
		this.failed = !0;
		this.loadCallback && this.loadCallback(this.path, !1);
	  },
	  resize: function (b) {
		var c = ig.getImagePixels(this.data, 0, 0, this.width, this.height),
		  d = this.width * b,
		  e = this.height * b,
		  f = ig.$new("canvas");
		f.width = d;
		f.height = e;
		for (var j = f.getContext("2d"), n = j.getImageData(0, 0, d, e), m = 0; m < e; m++) for (var g = 0; g < d; g++) {
		  var s = 4 * (Math.floor(m / b) * this.width + Math.floor(g / b)),
			A = 4 * (m * d + g);
		  n.data[A] = c.data[s];
		  n.data[A + 1] = c.data[s + 1];
		  n.data[A + 2] = c.data[s + 2];
		  n.data[A + 3] = c.data[s + 3];
		}
		j.putImageData(n, 0, 0);
		this.data = f;
	  },
	  draw: function (b, c, d, e, f, j) {
		if (this.loaded) {
		  var n = ig.system.scale;
		  f = (f ? f : this.width) * n;
		  j = (j ? j : this.height) * n;
		  ig.system.context.drawImage(this.data, d ? d * n : 0, e ? e * n : 0, f, j, ig.system.getDrawPos(b), ig.system.getDrawPos(c), f, j);
		  ig.Image.drawCount++;
		}
	  },
	  drawTile: function (b, c, d, e, f, j, n) {
		f = f ? f : e;
		if (this.loaded && !(e > this.width || f > this.height)) {
		  var m = ig.system.scale,
			g = Math.floor(e * m),
			s = Math.floor(f * m),
			A = j ? -1 : 1,
			B = n ? -1 : 1;
		  if (j || n) ig.system.context.save(), ig.system.context.scale(A, B);
		  ig.system.context.drawImage(this.data, Math.floor(d * e) % this.width * m, Math.floor(d * e / this.width) * f * m, g, s, ig.system.getDrawPos(b) * A - (j ? g : 0), ig.system.getDrawPos(c) * B - (n ? s : 0), g, s);
		  (j || n) && ig.system.context.restore();
		  ig.Image.drawCount++;
		}
	  }
	});
	ig.Image.drawCount = 0;
	ig.Image.cache = {};
	ig.Image.reloadCache = function () {
	  for (var b in ig.Image.cache) ig.Image.cache[b].reload();
	};
  });
  ig.baked = !0;
  ig.module("impact.font").requires("impact.image").defines(function () {
	ig.Font = ig.Image.extend({
	  widthMap: [],
	  indices: [],
	  firstChar: 32,
	  alpha: 1,
	  letterSpacing: 1,
	  lineSpacing: 0,
	  onload: function (b) {
		this._loadMetrics(this.data);
		this.parent(b);
	  },
	  widthForString: function (b) {
		if (-1 !== b.indexOf("\n")) {
		  b = b.split("\n");
		  for (var c = 0, d = 0; d < b.length; d++) c = Math.max(c, this._widthForLine(b[d]));
		  return c;
		}
		return this._widthForLine(b);
	  },
	  _widthForLine: function (b) {
		for (var c = 0, d = 0; d < b.length; d++) c += this.widthMap[b.charCodeAt(d) - this.firstChar] + this.letterSpacing;
		return c;
	  },
	  heightForString: function (b) {
		return b.split("\n").length * (this.height + this.lineSpacing);
	  },
	  draw: function (b, c, d, e) {
		"string" != typeof b && (b = b.toString());
		if (-1 !== b.indexOf("\n")) {
		  b = b.split("\n");
		  for (var f = this.height + this.lineSpacing, j = 0; j < b.length; j++) this.draw(b[j], c, d + j * f, e);
		} else {
		  if (e == ig.Font.ALIGN.RIGHT || e == ig.Font.ALIGN.CENTER) j = this._widthForLine(b), c -= e == ig.Font.ALIGN.CENTER ? j / 2 : j;
		  1 !== this.alpha && (ig.system.context.globalAlpha = this.alpha);
		  for (j = 0; j < b.length; j++) e = b.charCodeAt(j), c += this._drawChar(e - this.firstChar, c, d);
		  1 !== this.alpha && (ig.system.context.globalAlpha = 1);
		  ig.Image.drawCount += b.length;
		}
	  },
	  _drawChar: function (b, c, d) {
		if (!this.loaded || 0 > b || b >= this.indices.length) return 0;
		var e = ig.system.scale,
		  f = this.widthMap[b] * e,
		  j = (this.height - 2) * e;
		ig.system.context.drawImage(this.data, this.indices[b] * e, 0, f, j, ig.system.getDrawPos(c), ig.system.getDrawPos(d), f, j);
		return this.widthMap[b] + this.letterSpacing;
	  },
	  _loadMetrics: function (b) {
		this.height = b.height - 1;
		this.widthMap = [];
		this.indices = [];
		for (var c = ig.getImagePixels(b, 0, b.height - 1, b.width, 1), d = 0, e = 0, f = 0; f < b.width; f++) {
		  var j = 4 * f + 3;
		  127 < c.data[j] ? e++ : 128 > c.data[j] && e && (this.widthMap.push(e), this.indices.push(f - e), d++, e = 0);
		}
		this.widthMap.push(e);
		this.indices.push(f - e);
	  }
	});
	ig.Font.ALIGN = {
	  LEFT: 0,
	  RIGHT: 1,
	  CENTER: 2
	};
  });
  ig.baked = !0;
  ig.module("impact.sound").defines(function () {
	ig.SoundManager = ig.Class.extend({
	  clips: {},
	  volume: 1,
	  format: null,
	  init: function () {
		if (!ig.Sound.enabled || !window.Audio) ig.Sound.enabled = !1;else {
		  for (var b = new Audio(), c = 0; c < ig.Sound.use.length; c++) {
			var d = ig.Sound.use[c];
			if (b.canPlayType(d.mime)) {
			  this.format = d;
			  break;
			}
		  }
		  this.format || (ig.Sound.enabled = !1);
		}
	  },
	  load: function (b, c, d) {
		var e = ig.prefix + b.replace(/[^\.]+$/, this.format.ext) + ig.nocache;
		if (this.clips[b]) {
		  if (c && this.clips[b].length < ig.Sound.channels) for (c = this.clips[b].length; c < ig.Sound.channels; c++) {
			var f = new Audio(e);
			f.load();
			this.clips[b].push(f);
		  }
		  return this.clips[b][0];
		}
		var j = new Audio(e);
		d && (j.addEventListener("canplaythrough", function m(c) {
		  j.removeEventListener("canplaythrough", m, !1);
		  d(b, !0, c);
		}, !1), j.addEventListener("error", function (c) {
		  d(b, !1, c);
		}, !1));
		j.preload = "auto";
		j.load();
		this.clips[b] = [j];
		if (c) for (c = 1; c < ig.Sound.channels; c++) f = new Audio(e), f.load(), this.clips[b].push(f);
		return j;
	  },
	  get: function (b) {
		b = this.clips[b];
		for (var c = 0, d; d = b[c++];) if (d.paused || d.ended) return d.ended && (d.currentTime = 0), d;
		b[0].pause();
		b[0].currentTime = 0;
		return b[0];
	  }
	});
	ig.Music = ig.Class.extend({
	  tracks: [],
	  namedTracks: {},
	  currentTrack: null,
	  currentIndex: 0,
	  random: !1,
	  _volume: 1,
	  _loop: !1,
	  _fadeInterval: 0,
	  _fadeTimer: null,
	  _endedCallbackBound: null,
	  init: function () {
		this._endedCallbackBound = this._endedCallback.bind(this);
		Object.defineProperty ? (Object.defineProperty(this, "volume", {
		  get: this.getVolume.bind(this),
		  set: this.setVolume.bind(this)
		}), Object.defineProperty(this, "loop", {
		  get: this.getLooping.bind(this),
		  set: this.setLooping.bind(this)
		})) : this.__defineGetter__ && (this.__defineGetter__("volume", this.getVolume.bind(this)), this.__defineSetter__("volume", this.setVolume.bind(this)), this.__defineGetter__("loop", this.getLooping.bind(this)), this.__defineSetter__("loop", this.setLooping.bind(this)));
	  },
	  add: function (b, c) {
		if (ig.Sound.enabled) {
		  var d = ig.soundManager.load(b instanceof ig.Sound ? b.path : b, !1);
		  d.loop = this._loop;
		  d.volume = this._volume;
		  d.addEventListener("ended", this._endedCallbackBound, !1);
		  this.tracks.push(d);
		  c && (this.namedTracks[c] = d);
		  this.currentTrack || (this.currentTrack = d);
		}
	  },
	  next: function () {
		this.tracks.length && (this.stop(), this.currentIndex = this.random ? Math.floor(Math.random() * this.tracks.length) : (this.currentIndex + 1) % this.tracks.length, this.currentTrack = this.tracks[this.currentIndex], this.play());
	  },
	  pause: function () {
		this.currentTrack && this.currentTrack.pause();
	  },
	  stop: function () {
		this.currentTrack && (this.currentTrack.pause(), this.currentTrack.currentTime = 0);
	  },
	  play: function (b) {
		if (b && this.namedTracks[b]) b = this.namedTracks[b], b != this.currentTrack && (this.stop(), this.currentTrack = b);else if (!this.currentTrack) return;
		this.currentTrack.play();
	  },
	  getLooping: function () {
		return this._loop;
	  },
	  setLooping: function (b) {
		this._loop = b;
		for (var c in this.tracks) this.tracks[c].loop = b;
	  },
	  getVolume: function () {
		return this._volume;
	  },
	  setVolume: function (b) {
		this._volume = b.limit(0, 1);
		for (var c in this.tracks) this.tracks[c].volume = this._volume;
	  },
	  fadeOut: function (b) {
		this.currentTrack && (clearInterval(this._fadeInterval), this.fadeTimer = new ig.Timer(b), this._fadeInterval = setInterval(this._fadeStep.bind(this), 50));
	  },
	  _fadeStep: function () {
		var b = this.fadeTimer.delta().map(-this.fadeTimer.target, 0, 1, 0).limit(0, 1) * this._volume;
		0.01 >= b ? (this.stop(), this.currentTrack.volume = this._volume, clearInterval(this._fadeInterval)) : this.currentTrack.volume = b;
	  },
	  _endedCallback: function () {
		this._loop ? this.play() : this.next();
	  }
	});
	ig.Sound = ig.Class.extend({
	  path: "",
	  volume: 1,
	  currentClip: null,
	  multiChannel: !0,
	  init: function (b, c) {
		this.path = b;
		this.multiChannel = !1 !== c;
		this.load();
	  },
	  load: function (b) {
		ig.Sound.enabled ? ig.ready ? ig.soundManager.load(this.path, this.multiChannel, b) : ig.addResource(this) : b && b(this.path, !0);
	  },
	  play: function () {
		ig.Sound.enabled && (this.currentClip = ig.soundManager.get(this.path), this.currentClip.volume = ig.soundManager.volume * this.volume, this.currentClip.play());
	  },
	  stop: function () {
		this.currentClip && (this.currentClip.pause(), this.currentClip.currentTime = 0);
	  }
	});
	ig.Sound.FORMAT = {
	  MP3: {
		ext: "mp3",
		mime: "audio/mpeg"
	  },
	  M4A: {
		ext: "m4a",
		mime: "audio/mp4; codecs=mp4a"
	  },
	  OGG: {
		ext: "ogg",
		mime: "audio/ogg; codecs=vorbis"
	  },
	  WEBM: {
		ext: "webm",
		mime: "audio/webm; codecs=vorbis"
	  },
	  CAF: {
		ext: "caf",
		mime: "audio/x-caf"
	  }
	};
	ig.Sound.use = [ig.Sound.FORMAT.OGG, ig.Sound.FORMAT.MP3];
	ig.Sound.channels = 4;
	ig.Sound.enabled = !0;
  });
  ig.baked = !0;
  ig.module("impact.loader").requires("impact.image", "impact.font", "impact.sound").defines(function () {
	ig.Loader = ig.Class.extend({
	  resources: [],
	  gameClass: null,
	  status: 0,
	  done: !1,
	  _unloaded: [],
	  _drawStatus: 0,
	  _intervalId: 0,
	  _loadCallbackBound: null,
	  init: function (b, c) {
		this.gameClass = b;
		this.resources = c;
		this._loadCallbackBound = this._loadCallback.bind(this);
		for (var d = 0; d < this.resources.length; d++) this._unloaded.push(this.resources[d].path);
	  },
	  load: function () {
		ig.system.clear("#000");
		if (this.resources.length) {
		  for (var b = 0; b < this.resources.length; b++) this.loadResource(this.resources[b]);
		  this._intervalId = setInterval(this.draw.bind(this), 16);
		} else this.end();
	  },
	  loadResource: function (b) {
		b.load(this._loadCallbackBound);
	  },
	  end: function () {
		this.done || (this.done = !0, clearInterval(this._intervalId));
	  },
	  draw: function () {},
	  _loadCallback: function (b, c) {
		if (c) this._unloaded.erase(b);else throw "Failed to load resource: " + b;
		this.status = 1 - this._unloaded.length / this.resources.length;
		0 == this._unloaded.length && setTimeout(this.end.bind(this), 250);
	  }
	});
  });
  ig.baked = !0;
  ig.module("impact.timer").defines(function () {
	ig.Timer = ig.Class.extend({
	  target: 0,
	  base: 0,
	  last: 0,
	  pausedAt: 0,
	  init: function (b) {
		this.last = this.base = ig.Timer.time;
		this.target = b || 0;
	  },
	  set: function (b) {
		this.target = b || 0;
		this.base = ig.Timer.time;
		this.pausedAt = 0;
	  },
	  reset: function () {
		this.base = ig.Timer.time;
		this.pausedAt = 0;
	  },
	  tick: function () {
		var b = ig.Timer.time - this.last;
		this.last = ig.Timer.time;
		return this.pausedAt ? 0 : b;
	  },
	  delta: function () {
		return (this.pausedAt || ig.Timer.time) - this.base - this.target;
	  },
	  pause: function () {
		this.pausedAt || (this.pausedAt = ig.Timer.time);
	  },
	  unpause: function () {
		this.pausedAt && (this.base += ig.Timer.time - this.pausedAt, this.pausedAt = 0);
	  }
	});
	ig.Timer._last = 0;
	ig.Timer.time = Number.MIN_VALUE;
	ig.Timer.timeScale = 1;
	ig.Timer.maxStep = 0.05;
	ig.Timer.step = function () {
	  var b = Date.now();
	  ig.Timer.time += Math.min((b - ig.Timer._last) / 1E3, ig.Timer.maxStep) * ig.Timer.timeScale;
	  ig.Timer._last = b;
	};
  });
  ig.baked = !0;
  ig.module("impact.system").requires("impact.timer", "impact.image").defines(function () {
	ig.System = ig.Class.extend({
	  fps: 30,
	  width: 320,
	  height: 240,
	  realWidth: 320,
	  realHeight: 240,
	  scale: 1,
	  tick: 0,
	  animationId: 0,
	  newGameClass: null,
	  running: !1,
	  delegate: null,
	  clock: null,
	  canvas: null,
	  context: null,
	  init: function (b, c, d, e, f) {
		this.fps = c;
		this.clock = new ig.Timer();
		this.canvas = ig.$(b);
		this.resize(d, e, f);
		this.context = this.canvas.getContext("2d");
		this.getDrawPos = ig.System.drawMode;
		1 != this.scale && (ig.System.scaleMode = ig.System.SCALE.CRISP);
		ig.System.scaleMode(this.canvas, this.context);
	  },
	  resize: function (b, c, d) {
		this.width = b;
		this.height = c;
		this.scale = d || this.scale;
		this.realWidth = this.width * this.scale;
		this.realHeight = this.height * this.scale;
		this.canvas.width = this.realWidth;
		this.canvas.height = this.realHeight;
	  },
	  setGame: function (b) {
		this.running ? this.newGameClass = b : this.setGameNow(b);
	  },
	  setGameNow: function (b) {
		ig.game = new b();
		ig.system.setDelegate(ig.game);
	  },
	  setDelegate: function (b) {
		if ("function" == typeof b.run) this.delegate = b, this.startRunLoop();else throw "System.setDelegate: No run() function in object";
	  },
	  stopRunLoop: function () {
		ig.clearAnimation(this.animationId);
		this.running = !1;
	  },
	  startRunLoop: function () {
		this.stopRunLoop();
		this.animationId = ig.setAnimation(this.run.bind(this), this.canvas);
		this.running = !0;
	  },
	  clear: function (b) {
		this.context.fillStyle = b;
		this.context.fillRect(0, 0, this.realWidth, this.realHeight);
	  },
	  run: function () {
		ig.Timer.step();
		this.tick = this.clock.tick();
		this.delegate.run();
		ig.input.clearPressed();
		this.newGameClass && (this.setGameNow(this.newGameClass), this.newGameClass = null);
	  },
	  getDrawPos: null
	});
	ig.System.DRAW = {
	  AUTHENTIC: function (b) {
		return Math.round(b) * this.scale;
	  },
	  SMOOTH: function (b) {
		return Math.round(b * this.scale);
	  },
	  SUBPIXEL: function (b) {
		return b * this.scale;
	  }
	};
	ig.System.drawMode = ig.System.DRAW.SMOOTH;
	ig.System.SCALE = {
	  CRISP: function (b, c) {
		ig.setVendorAttribute(c, "imageSmoothingEnabled", !1);
		b.style.imageRendering = "-moz-crisp-edges";
		b.style.imageRendering = "-o-crisp-edges";
		b.style.imageRendering = "-webkit-optimize-contrast";
		b.style.imageRendering = "crisp-edges";
		b.style.msInterpolationMode = "nearest-neighbor";
	  },
	  SMOOTH: function (b, c) {
		ig.setVendorAttribute(c, "imageSmoothingEnabled", !0);
		b.style.imageRendering = "";
		b.style.msInterpolationMode = "";
	  }
	};
	ig.System.scaleMode = ig.System.SCALE.SMOOTH;
  });
  ig.baked = !0;
  ig.module("impact.input").defines(function () {
	ig.KEY = {
	  MOUSE1: -1,
	  MOUSE2: -3,
	  MWHEEL_UP: -4,
	  MWHEEL_DOWN: -5,
	  BACKSPACE: 8,
	  TAB: 9,
	  ENTER: 13,
	  PAUSE: 19,
	  CAPS: 20,
	  ESC: 27,
	  SPACE: 32,
	  PAGE_UP: 33,
	  PAGE_DOWN: 34,
	  END: 35,
	  HOME: 36,
	  LEFT_ARROW: 37,
	  UP_ARROW: 38,
	  RIGHT_ARROW: 39,
	  DOWN_ARROW: 40,
	  INSERT: 45,
	  DELETE: 46,
	  _0: 48,
	  _1: 49,
	  _2: 50,
	  _3: 51,
	  _4: 52,
	  _5: 53,
	  _6: 54,
	  _7: 55,
	  _8: 56,
	  _9: 57,
	  A: 65,
	  B: 66,
	  C: 67,
	  D: 68,
	  E: 69,
	  F: 70,
	  G: 71,
	  H: 72,
	  I: 73,
	  J: 74,
	  K: 75,
	  L: 76,
	  M: 77,
	  N: 78,
	  O: 79,
	  P: 80,
	  Q: 81,
	  R: 82,
	  S: 83,
	  T: 84,
	  U: 85,
	  V: 86,
	  W: 87,
	  X: 88,
	  Y: 89,
	  Z: 90,
	  NUMPAD_0: 96,
	  NUMPAD_1: 97,
	  NUMPAD_2: 98,
	  NUMPAD_3: 99,
	  NUMPAD_4: 100,
	  NUMPAD_5: 101,
	  NUMPAD_6: 102,
	  NUMPAD_7: 103,
	  NUMPAD_8: 104,
	  NUMPAD_9: 105,
	  MULTIPLY: 106,
	  ADD: 107,
	  SUBSTRACT: 109,
	  DECIMAL: 110,
	  DIVIDE: 111,
	  F1: 112,
	  F2: 113,
	  F3: 114,
	  F4: 115,
	  F5: 116,
	  F6: 117,
	  F7: 118,
	  F8: 119,
	  F9: 120,
	  F10: 121,
	  F11: 122,
	  F12: 123,
	  SHIFT: 16,
	  CTRL: 17,
	  ALT: 18,
	  PLUS: 187,
	  COMMA: 188,
	  MINUS: 189,
	  PERIOD: 190
	};
	ig.Input = ig.Class.extend({
	  bindings: {},
	  actions: {},
	  presses: {},
	  locks: {},
	  delayedKeyup: {},
	  isUsingMouse: !1,
	  isUsingKeyboard: !1,
	  isUsingAccelerometer: !1,
	  mouse: {
		x: 0,
		y: 0
	  },
	  accel: {
		x: 0,
		y: 0,
		z: 0
	  },
	  initMouse: function () {
		if (!this.isUsingMouse) {
		  this.isUsingMouse = !0;
		  var b = this.mousewheel.bind(this);
		  ig.system.canvas.addEventListener("mousewheel", b, !1);
		  ig.system.canvas.addEventListener("DOMMouseScroll", b, !1);
		  ig.system.canvas.addEventListener("contextmenu", this.contextmenu.bind(this), !1);
		  ig.system.canvas.addEventListener("mousedown", this.keydown.bind(this), !1);
		  ig.system.canvas.addEventListener("mouseup", this.keyup.bind(this), !1);
		  ig.system.canvas.addEventListener("mousemove", this.mousemove.bind(this), !1);
		  ig.ua.touchDevice && (ig.system.canvas.addEventListener("touchstart", this.keydown.bind(this), !1), ig.system.canvas.addEventListener("touchend", this.keyup.bind(this), !1), ig.system.canvas.addEventListener("touchmove", this.mousemove.bind(this), !1), ig.system.canvas.addEventListener("MSPointerDown", this.keydown.bind(this), !1), ig.system.canvas.addEventListener("MSPointerUp", this.keyup.bind(this), !1), ig.system.canvas.addEventListener("MSPointerMove", this.mousemove.bind(this), !1), ig.system.canvas.style.msTouchAction = "none");
		}
	  },
	  initKeyboard: function () {
		this.isUsingKeyboard || (this.isUsingKeyboard = !0, window.addEventListener("keydown", this.keydown.bind(this), !1), window.addEventListener("keyup", this.keyup.bind(this), !1));
	  },
	  initAccelerometer: function () {
		this.isUsingAccelerometer || window.addEventListener("devicemotion", this.devicemotion.bind(this), !1);
	  },
	  mousewheel: function (b) {
		var c = this.bindings[0 < (b.wheelDelta ? b.wheelDelta : -1 * b.detail) ? ig.KEY.MWHEEL_UP : ig.KEY.MWHEEL_DOWN];
		c && (this.actions[c] = !0, this.presses[c] = !0, this.delayedKeyup[c] = !0, b.stopPropagation(), b.preventDefault());
	  },
	  mousemove: function (b) {
		var c = parseInt(ig.system.canvas.offsetWidth) || ig.system.realWidth;
		ig.ua.mobile && (c = ig.system.realWidth);
		var c = ig.system.scale * (c / ig.system.realWidth),
		  d = {
			left: 0,
			top: 0
		  };
		ig.system.canvas.getBoundingClientRect && (d = ig.system.canvas.getBoundingClientRect());
		b = b.touches ? b.touches[0] : b;
		this.mouse.x = (b.clientX - d.left) / c;
		this.mouse.y = (b.clientY - d.top) / c;
	  },
	  contextmenu: function (b) {
		this.bindings[ig.KEY.MOUSE2] && (b.stopPropagation(), b.preventDefault());
	  },
	  keydown: function (b) {
		var c = b.target.tagName;
		if (!("INPUT" == c || "TEXTAREA" == c)) if (c = "keydown" == b.type ? b.keyCode : 2 == b.button ? ig.KEY.MOUSE2 : ig.KEY.MOUSE1, ("touchstart" == b.type || "mousedown" == b.type) && this.mousemove(b), c = this.bindings[c]) this.actions[c] = !0, this.locks[c] || (this.presses[c] = !0, this.locks[c] = !0), b.stopPropagation(), b.preventDefault();
	  },
	  keyup: function (b) {
		var c = b.target.tagName;
		if (!("INPUT" == c || "TEXTAREA" == c)) if (c = this.bindings["keyup" == b.type ? b.keyCode : 2 == b.button ? ig.KEY.MOUSE2 : ig.KEY.MOUSE1]) this.delayedKeyup[c] = !0, b.stopPropagation(), b.preventDefault();
	  },
	  devicemotion: function (b) {
		this.accel = b.accelerationIncludingGravity;
	  },
	  bind: function (b, c) {
		0 > b ? this.initMouse() : 0 < b && this.initKeyboard();
		this.bindings[b] = c;
	  },
	  bindTouch: function (b, c) {
		var d = ig.$(b),
		  e = this;
		d.addEventListener("touchstart", function (b) {
		  e.touchStart(b, c);
		}, !1);
		d.addEventListener("touchend", function (b) {
		  e.touchEnd(b, c);
		}, !1);
		d.addEventListener("MSPointerDown", function (b) {
		  e.touchStart(b, c);
		}, !1);
		d.addEventListener("MSPointerUp", function (b) {
		  e.touchEnd(b, c);
		}, !1);
	  },
	  unbind: function (b) {
		this.delayedKeyup[this.bindings[b]] = !0;
		this.bindings[b] = null;
	  },
	  unbindAll: function () {
		this.bindings = {};
		this.actions = {};
		this.presses = {};
		this.locks = {};
		this.delayedKeyup = {};
	  },
	  state: function (b) {
		return this.actions[b];
	  },
	  pressed: function (b) {
		return this.presses[b];
	  },
	  released: function (b) {
		return !!this.delayedKeyup[b];
	  },
	  clearPressed: function () {
		for (var b in this.delayedKeyup) this.actions[b] = !1, this.locks[b] = !1;
		this.delayedKeyup = {};
		this.presses = {};
	  },
	  touchStart: function (b, c) {
		this.actions[c] = !0;
		this.presses[c] = !0;
		b.stopPropagation();
		b.preventDefault();
		return !1;
	  },
	  touchEnd: function (b, c) {
		this.delayedKeyup[c] = !0;
		b.stopPropagation();
		b.preventDefault();
		return !1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("impact.impact").requires("dom.ready", "impact.loader", "impact.system", "impact.input", "impact.sound").defines(function () {
	ig.main = function (b, c, d, e, f, j, n) {
	  ig.system = new ig.System(b, d, e, f, j || 1);
	  ig.input = new ig.Input();
	  ig.soundManager = new ig.SoundManager();
	  ig.music = new ig.Music();
	  ig.ready = !0;
	  new (n || ig.Loader)(c, ig.resources).load();
	};
  });
  ig.baked = !0;
  ig.module("impact.animation").requires("impact.timer", "impact.image").defines(function () {
	ig.AnimationSheet = ig.Class.extend({
	  width: 8,
	  height: 8,
	  image: null,
	  init: function (b, c, d) {
		this.width = c;
		this.height = d;
		this.image = new ig.Image(b);
	  }
	});
	ig.Animation = ig.Class.extend({
	  sheet: null,
	  timer: null,
	  sequence: [],
	  flip: {
		x: !1,
		y: !1
	  },
	  pivot: {
		x: 0,
		y: 0
	  },
	  frame: 0,
	  tile: 0,
	  loopCount: 0,
	  alpha: 1,
	  angle: 0,
	  init: function (b, c, d, e) {
		this.sheet = b;
		this.pivot = {
		  x: b.width / 2,
		  y: b.height / 2
		};
		this.timer = new ig.Timer();
		this.frameTime = c;
		this.sequence = d;
		this.stop = !!e;
		this.tile = this.sequence[0];
	  },
	  rewind: function () {
		this.timer.set();
		this.frame = this.loopCount = 0;
		this.tile = this.sequence[0];
		return this;
	  },
	  gotoFrame: function (b) {
		this.timer.set(this.frameTime * -b - 1E-4);
		this.update();
	  },
	  gotoRandomFrame: function () {
		this.gotoFrame(Math.floor(Math.random() * this.sequence.length));
	  },
	  update: function () {
		var b = Math.floor(this.timer.delta() / this.frameTime);
		this.loopCount = Math.floor(b / this.sequence.length);
		this.frame = this.stop && 0 < this.loopCount ? this.sequence.length - 1 : b % this.sequence.length;
		this.tile = this.sequence[this.frame];
	  },
	  draw: function (b, c) {
		var d = Math.max(this.sheet.width, this.sheet.height);
		b > ig.system.width || c > ig.system.height || 0 > b + d || 0 > c + d || (1 != this.alpha && (ig.system.context.globalAlpha = this.alpha), 0 == this.angle ? this.sheet.image.drawTile(b, c, this.tile, this.sheet.width, this.sheet.height, this.flip.x, this.flip.y) : (ig.system.context.save(), ig.system.context.translate(ig.system.getDrawPos(b + this.pivot.x), ig.system.getDrawPos(c + this.pivot.y)), ig.system.context.rotate(this.angle), this.sheet.image.drawTile(-this.pivot.x, -this.pivot.y, this.tile, this.sheet.width, this.sheet.height, this.flip.x, this.flip.y), ig.system.context.restore()), 1 != this.alpha && (ig.system.context.globalAlpha = 1));
	  }
	});
  });
  ig.baked = !0;
  ig.module("impact.entity").requires("impact.animation", "impact.impact").defines(function () {
	ig.Entity = ig.Class.extend({
	  id: 0,
	  settings: {},
	  size: {
		x: 16,
		y: 16
	  },
	  offset: {
		x: 0,
		y: 0
	  },
	  pos: {
		x: 0,
		y: 0
	  },
	  last: {
		x: 0,
		y: 0
	  },
	  vel: {
		x: 0,
		y: 0
	  },
	  accel: {
		x: 0,
		y: 0
	  },
	  friction: {
		x: 0,
		y: 0
	  },
	  maxVel: {
		x: 100,
		y: 100
	  },
	  zIndex: 0,
	  gravityFactor: 1,
	  standing: !1,
	  bounciness: 0,
	  minBounceVelocity: 40,
	  anims: {},
	  animSheet: null,
	  currentAnim: null,
	  health: 10,
	  type: 0,
	  checkAgainst: 0,
	  collides: 0,
	  _killed: !1,
	  slopeStanding: {
		min: 44 .toRad(),
		max: 136 .toRad()
	  },
	  init: function (b, c, d) {
		this.id = ++ig.Entity._lastId;
		this.pos.x = this.last.x = b;
		this.pos.y = this.last.y = c;
		ig.merge(this, d);
		ig.global.wm || (this.context = ig.system.context);
	  },
	  reset: function (b, c, d) {
		var e = this.constructor.prototype;
		this.pos.x = b;
		this.pos.y = c;
		this.last.x = b;
		this.last.y = c;
		this.vel.x = e.vel.x;
		this.vel.y = e.vel.y;
		this.accel.x = e.accel.x;
		this.accel.y = e.accel.y;
		this.health = e.health;
		this._killed = e._killed;
		this.standing = e.standing;
		this.type = e.type;
		this.checkAgainst = e.checkAgainst;
		this.collides = e.collides;
		ig.merge(this, d);
	  },
	  addAnim: function (b, c, d, e) {
		if (!this.animSheet) throw "No animSheet to add the animation " + b + " to.";
		c = new ig.Animation(this.animSheet, c, d, e);
		this.anims[b] = c;
		this.currentAnim || (this.currentAnim = c);
		return c;
	  },
	  update: function () {
		this.last.x = this.pos.x;
		this.last.y = this.pos.y;
		this.vel.y += ig.game.gravity * ig.system.tick * this.gravityFactor;
		this.vel.x = this.getNewVelocity(this.vel.x, this.accel.x, this.friction.x, this.maxVel.x);
		this.vel.y = this.getNewVelocity(this.vel.y, this.accel.y, this.friction.y, this.maxVel.y);
		var b = ig.game.collisionMap.trace(this.pos.x, this.pos.y, this.vel.x * ig.system.tick, this.vel.y * ig.system.tick, this.size.x, this.size.y);
		this.handleMovementTrace(b);
		this.currentAnim && this.currentAnim.update();
	  },
	  getNewVelocity: function (b, c, d, e) {
		return c ? (b + c * ig.system.tick).limit(-e, e) : d ? (c = d * ig.system.tick, 0 < b - c ? b - c : 0 > b + c ? b + c : 0) : b.limit(-e, e);
	  },
	  handleMovementTrace: function (b) {
		this.standing = !1;
		b.collision.y && (0 < this.bounciness && Math.abs(this.vel.y) > this.minBounceVelocity ? this.vel.y *= -this.bounciness : (0 < this.vel.y && (this.standing = !0), this.vel.y = 0));
		b.collision.x && (this.vel.x = 0 < this.bounciness && Math.abs(this.vel.x) > this.minBounceVelocity ? this.vel.x * -this.bounciness : 0);
		if (b.collision.slope) {
		  var c = b.collision.slope;
		  if (0 < this.bounciness) {
			var d = this.vel.x * c.nx + this.vel.y * c.ny;
			this.vel.x = (this.vel.x - 2 * c.nx * d) * this.bounciness;
			this.vel.y = (this.vel.y - 2 * c.ny * d) * this.bounciness;
		  } else d = (this.vel.x * c.x + this.vel.y * c.y) / (c.x * c.x + c.y * c.y), this.vel.x = c.x * d, this.vel.y = c.y * d, c = Math.atan2(c.x, c.y), c > this.slopeStanding.min && c < this.slopeStanding.max && (this.standing = !0);
		}
		this.pos = b.pos;
	  },
	  draw: function () {
		this.currentAnim && this.currentAnim.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
	  },
	  kill: function () {
		ig.game.removeEntity(this);
	  },
	  receiveDamage: function (b) {
		this.health -= b;
		0 >= this.health && this.kill();
	  },
	  touches: function (b) {
		return !(this.pos.x >= b.pos.x + b.size.x || this.pos.x + this.size.x <= b.pos.x || this.pos.y >= b.pos.y + b.size.y || this.pos.y + this.size.y <= b.pos.y);
	  },
	  distanceTo: function (b) {
		var c = this.pos.x + this.size.x / 2 - (b.pos.x + b.size.x / 2);
		b = this.pos.y + this.size.y / 2 - (b.pos.y + b.size.y / 2);
		return Math.sqrt(c * c + b * b);
	  },
	  angleTo: function (b) {
		return Math.atan2(b.pos.y + b.size.y / 2 - (this.pos.y + this.size.y / 2), b.pos.x + b.size.x / 2 - (this.pos.x + this.size.x / 2));
	  },
	  check: function () {},
	  collideWith: function () {},
	  ready: function () {},
	  erase: function () {}
	});
	ig.Entity._lastId = 0;
	ig.Entity.COLLIDES = {
	  NEVER: 0,
	  LITE: 1,
	  PASSIVE: 2,
	  ACTIVE: 4,
	  FIXED: 8
	};
	ig.Entity.TYPE = {
	  NONE: 0,
	  A: 1,
	  B: 2,
	  BOTH: 3
	};
	ig.Entity.checkPair = function (b, c) {
	  b.checkAgainst & c.type && b.check(c);
	  c.checkAgainst & b.type && c.check(b);
	  b.collides && c.collides && b.collides + c.collides > ig.Entity.COLLIDES.ACTIVE && ig.Entity.solveCollision(b, c);
	};
	ig.Entity.solveCollision = function (b, c) {
	  var d = null;
	  if (b.collides == ig.Entity.COLLIDES.LITE || c.collides == ig.Entity.COLLIDES.FIXED) d = b;else if (c.collides == ig.Entity.COLLIDES.LITE || b.collides == ig.Entity.COLLIDES.FIXED) d = c;
	  b.last.x + b.size.x > c.last.x && b.last.x < c.last.x + c.size.x ? (b.last.y < c.last.y ? ig.Entity.seperateOnYAxis(b, c, d) : ig.Entity.seperateOnYAxis(c, b, d), b.collideWith(c, "y"), c.collideWith(b, "y")) : b.last.y + b.size.y > c.last.y && b.last.y < c.last.y + c.size.y && (b.last.x < c.last.x ? ig.Entity.seperateOnXAxis(b, c, d) : ig.Entity.seperateOnXAxis(c, b, d), b.collideWith(c, "x"), c.collideWith(b, "x"));
	};
	ig.Entity.seperateOnXAxis = function (b, c, d) {
	  var e = b.pos.x + b.size.x - c.pos.x;
	  d ? (d.vel.x = -d.vel.x * d.bounciness + (b === d ? c : b).vel.x, c = ig.game.collisionMap.trace(d.pos.x, d.pos.y, d == b ? -e : e, 0, d.size.x, d.size.y), d.pos.x = c.pos.x) : (d = (b.vel.x - c.vel.x) / 2, b.vel.x = -d, c.vel.x = d, d = ig.game.collisionMap.trace(b.pos.x, b.pos.y, -e / 2, 0, b.size.x, b.size.y), b.pos.x = Math.floor(d.pos.x), b = ig.game.collisionMap.trace(c.pos.x, c.pos.y, e / 2, 0, c.size.x, c.size.y), c.pos.x = Math.ceil(b.pos.x));
	};
	ig.Entity.seperateOnYAxis = function (b, c, d) {
	  var e = b.pos.y + b.size.y - c.pos.y;
	  if (d) {
		c = b === d ? c : b;
		d.vel.y = -d.vel.y * d.bounciness + c.vel.y;
		var f = 0;
		d == b && Math.abs(d.vel.y - c.vel.y) < d.minBounceVelocity && (d.standing = !0, f = c.vel.x * ig.system.tick);
		b = ig.game.collisionMap.trace(d.pos.x, d.pos.y, f, d == b ? -e : e, d.size.x, d.size.y);
		d.pos.y = b.pos.y;
		d.pos.x = b.pos.x;
	  } else ig.game.gravity && (c.standing || 0 < b.vel.y) ? (d = ig.game.collisionMap.trace(b.pos.x, b.pos.y, 0, -(b.pos.y + b.size.y - c.pos.y), b.size.x, b.size.y), b.pos.y = d.pos.y, 0 < b.bounciness && b.vel.y > b.minBounceVelocity ? b.vel.y *= -b.bounciness : (b.standing = !0, b.vel.y = 0)) : (d = (b.vel.y - c.vel.y) / 2, b.vel.y = -d, c.vel.y = d, f = c.vel.x * ig.system.tick, d = ig.game.collisionMap.trace(b.pos.x, b.pos.y, f, -e / 2, b.size.x, b.size.y), b.pos.y = d.pos.y, b = ig.game.collisionMap.trace(c.pos.x, c.pos.y, 0, e / 2, c.size.x, c.size.y), c.pos.y = b.pos.y);
	};
  });
  ig.baked = !0;
  ig.module("impact.map").defines(function () {
	ig.Map = ig.Class.extend({
	  tilesize: 8,
	  width: 1,
	  height: 1,
	  data: [[]],
	  name: null,
	  init: function (b, c) {
		this.tilesize = b;
		this.data = c;
		this.height = c.length;
		this.width = c[0].length;
		this.pxWidth = this.width * this.tilesize;
		this.pxHeight = this.height * this.tilesize;
	  },
	  getTile: function (b, c) {
		var d = Math.floor(b / this.tilesize),
		  e = Math.floor(c / this.tilesize);
		return 0 <= d && d < this.width && 0 <= e && e < this.height ? this.data[e][d] : 0;
	  },
	  setTile: function (b, c, d) {
		b = Math.floor(b / this.tilesize);
		c = Math.floor(c / this.tilesize);
		0 <= b && b < this.width && 0 <= c && c < this.height && (this.data[c][b] = d);
	  }
	});
  });
  ig.baked = !0;
  ig.module("impact.collision-map").requires("impact.map").defines(function () {
	ig.CollisionMap = ig.Map.extend({
	  lastSlope: 1,
	  tiledef: null,
	  init: function (b, c, f) {
		this.parent(b, c);
		this.tiledef = f || ig.CollisionMap.defaultTileDef;
		for (var j in this.tiledef) j | 0 > this.lastSlope && (this.lastSlope = j | 0);
	  },
	  trace: function (b, c, f, j, n, m) {
		var g = {
			collision: {
			  x: !1,
			  y: !1,
			  slope: !1
			},
			pos: {
			  x: b,
			  y: c
			},
			tile: {
			  x: 0,
			  y: 0
			}
		  },
		  s = Math.ceil(Math.max(Math.abs(f), Math.abs(j)) / this.tilesize);
		if (1 < s) for (var A = f / s, B = j / s, C = 0; C < s && (A || B) && !(this._traceStep(g, b, c, A, B, n, m, f, j, C), b = g.pos.x, c = g.pos.y, g.collision.x && (f = A = 0), g.collision.y && (j = B = 0), g.collision.slope); C++);else this._traceStep(g, b, c, f, j, n, m, f, j, 0);
		return g;
	  },
	  _traceStep: function (b, c, f, j, n, m, g, s, A, B) {
		b.pos.x += j;
		b.pos.y += n;
		var C = 0;
		if (j) {
		  var D = 0 < j ? m : 0,
			F = 0 > j ? this.tilesize : 0,
			C = Math.max(Math.floor(f / this.tilesize), 0),
			G = Math.min(Math.ceil((f + g) / this.tilesize), this.height);
		  j = Math.floor((b.pos.x + D) / this.tilesize);
		  var u = Math.floor((c + D) / this.tilesize);
		  if (0 < B || j == u || 0 > u || u >= this.width) u = -1;
		  if (0 <= j && j < this.width) for (var H = C; H < G && !(-1 != u && (C = this.data[H][u], 1 < C && C <= this.lastSlope && this._checkTileDef(b, C, c, f, s, A, m, g, u, H))); H++) if (C = this.data[H][j], 1 == C || C > this.lastSlope || 1 < C && this._checkTileDef(b, C, c, f, s, A, m, g, j, H)) {
			if (1 < C && C <= this.lastSlope && b.collision.slope) break;
			b.collision.x = !0;
			b.tile.x = C;
			c = b.pos.x = j * this.tilesize - D + F;
			s = 0;
			break;
		  }
		}
		if (n) {
		  D = 0 < n ? g : 0;
		  n = 0 > n ? this.tilesize : 0;
		  C = Math.max(Math.floor(b.pos.x / this.tilesize), 0);
		  F = Math.min(Math.ceil((b.pos.x + m) / this.tilesize), this.width);
		  H = Math.floor((b.pos.y + D) / this.tilesize);
		  G = Math.floor((f + D) / this.tilesize);
		  if (0 < B || H == G || 0 > G || G >= this.height) G = -1;
		  if (0 <= H && H < this.height) for (j = C; j < F && !(-1 != G && (C = this.data[G][j], 1 < C && C <= this.lastSlope && this._checkTileDef(b, C, c, f, s, A, m, g, j, G))); j++) if (C = this.data[H][j], 1 == C || C > this.lastSlope || 1 < C && this._checkTileDef(b, C, c, f, s, A, m, g, j, H)) {
			if (1 < C && C <= this.lastSlope && b.collision.slope) break;
			b.collision.y = !0;
			b.tile.y = C;
			b.pos.y = H * this.tilesize - D + n;
			break;
		  }
		}
	  },
	  _checkTileDef: function (b, c, f, j, n, m, g, s, A, B) {
		var C = this.tiledef[c];
		if (!C) return !1;
		c = (C[2] - C[0]) * this.tilesize;
		var D = (C[3] - C[1]) * this.tilesize,
		  F = C[4];
		g = f + n + (0 > D ? g : 0) - (A + C[0]) * this.tilesize;
		s = j + m + (0 < c ? s : 0) - (B + C[1]) * this.tilesize;
		if (0 < c * s - D * g) {
		  if (0 > n * -D + m * c) return F;
		  A = Math.sqrt(c * c + D * D);
		  B = D / A;
		  A = -c / A;
		  var G = g * B + s * A,
			C = B * G,
			G = A * G;
		  if (C * C + G * G >= n * n + m * m) return F || 0.5 > c * (s - m) - D * (g - n);
		  b.pos.x = f + n - C;
		  b.pos.y = j + m - G;
		  b.collision.slope = {
			x: c,
			y: D,
			nx: B,
			ny: A
		  };
		  return !0;
		}
		return !1;
	  }
	});
	var b = 1 / 3,
	  c = 2 / 3;
	ig.CollisionMap.defaultTileDef = {
	  5: [0, 1, 1, c, !0],
	  6: [0, c, 1, b, !0],
	  7: [0, b, 1, 0, !0],
	  3: [0, 1, 1, 0.5, !0],
	  4: [0, 0.5, 1, 0, !0],
	  2: [0, 1, 1, 0, !0],
	  10: [0.5, 1, 1, 0, !0],
	  21: [0, 1, 0.5, 0, !0],
	  32: [c, 1, 1, 0, !0],
	  43: [b, 1, c, 0, !0],
	  54: [0, 1, b, 0, !0],
	  27: [0, 0, 1, b, !0],
	  28: [0, b, 1, c, !0],
	  29: [0, c, 1, 1, !0],
	  25: [0, 0, 1, 0.5, !0],
	  26: [0, 0.5, 1, 1, !0],
	  24: [0, 0, 1, 1, !0],
	  11: [0, 0, 0.5, 1, !0],
	  22: [0.5, 0, 1, 1, !0],
	  33: [0, 0, b, 1, !0],
	  44: [b, 0, c, 1, !0],
	  55: [c, 0, 1, 1, !0],
	  16: [1, b, 0, 0, !0],
	  17: [1, c, 0, b, !0],
	  18: [1, 1, 0, c, !0],
	  14: [1, 0.5, 0, 0, !0],
	  15: [1, 1, 0, 0.5, !0],
	  13: [1, 1, 0, 0, !0],
	  8: [0.5, 1, 0, 0, !0],
	  19: [1, 1, 0.5, 0, !0],
	  30: [b, 1, 0, 0, !0],
	  41: [c, 1, b, 0, !0],
	  52: [1, 1, c, 0, !0],
	  38: [1, c, 0, 1, !0],
	  39: [1, b, 0, c, !0],
	  40: [1, 0, 0, b, !0],
	  36: [1, 0.5, 0, 1, !0],
	  37: [1, 0, 0, 0.5, !0],
	  35: [1, 0, 0, 1, !0],
	  9: [1, 0, 0.5, 1, !0],
	  20: [0.5, 0, 0, 1, !0],
	  31: [1, 0, c, 1, !0],
	  42: [c, 0, b, 1, !0],
	  53: [b, 0, 0, 1, !0],
	  12: [0, 0, 1, 0, !1],
	  23: [1, 1, 0, 1, !1],
	  34: [1, 0, 1, 1, !1],
	  45: [0, 1, 0, 0, !1]
	};
	ig.CollisionMap.staticNoCollision = {
	  trace: function (b, c, f, j) {
		return {
		  collision: {
			x: !1,
			y: !1,
			slope: !1
		  },
		  pos: {
			x: b + f,
			y: c + j
		  },
		  tile: {
			x: 0,
			y: 0
		  }
		};
	  }
	};
  });
  ig.baked = !0;
  ig.module("impact.background-map").requires("impact.map", "impact.image").defines(function () {
	ig.BackgroundMap = ig.Map.extend({
	  tiles: null,
	  scroll: {
		x: 0,
		y: 0
	  },
	  distance: 1,
	  repeat: !1,
	  tilesetName: "",
	  foreground: !1,
	  enabled: !0,
	  preRender: !1,
	  preRenderedChunks: null,
	  chunkSize: 512,
	  debugChunks: !1,
	  anims: {},
	  init: function (b, c, d) {
		this.parent(b, c);
		this.setTileset(d);
	  },
	  setTileset: function (b) {
		this.tilesetName = b instanceof ig.Image ? b.path : b;
		this.tiles = new ig.Image(this.tilesetName);
		this.preRenderedChunks = null;
	  },
	  setScreenPos: function (b, c) {
		this.scroll.x = b / this.distance;
		this.scroll.y = c / this.distance;
	  },
	  preRenderMapToChunks: function () {
		var b = this.width * this.tilesize * ig.system.scale,
		  c = this.height * this.tilesize * ig.system.scale;
		this.chunkSize = Math.min(Math.max(b, c), this.chunkSize);
		var d = Math.ceil(b / this.chunkSize),
		  e = Math.ceil(c / this.chunkSize);
		this.preRenderedChunks = [];
		for (var f = 0; f < e; f++) {
		  this.preRenderedChunks[f] = [];
		  for (var j = 0; j < d; j++) this.preRenderedChunks[f][j] = this.preRenderChunk(j, f, j == d - 1 ? b - j * this.chunkSize : this.chunkSize, f == e - 1 ? c - f * this.chunkSize : this.chunkSize);
		}
	  },
	  preRenderChunk: function (b, c, d, e) {
		var f = d / this.tilesize / ig.system.scale + 1,
		  j = e / this.tilesize / ig.system.scale + 1,
		  n = b * this.chunkSize / ig.system.scale % this.tilesize,
		  m = c * this.chunkSize / ig.system.scale % this.tilesize;
		b = Math.floor(b * this.chunkSize / this.tilesize / ig.system.scale);
		c = Math.floor(c * this.chunkSize / this.tilesize / ig.system.scale);
		var g = ig.$new("canvas");
		g.width = d;
		g.height = e;
		g.retinaResolutionEnabled = !1;
		e = g.getContext("2d");
		ig.System.scaleMode(g, e);
		d = ig.system.context;
		ig.system.context = e;
		for (e = 0; e < f; e++) for (var s = 0; s < j; s++) if (e + b < this.width && s + c < this.height) {
		  var A = this.data[s + c][e + b];
		  A && this.tiles.drawTile(e * this.tilesize - n, s * this.tilesize - m, A - 1, this.tilesize);
		}
		ig.system.context = d;
		return g;
	  },
	  draw: function () {
		this.tiles.loaded && this.enabled && (this.preRender ? this.drawPreRendered() : this.drawTiled());
	  },
	  drawPreRendered: function () {
		this.preRenderedChunks || this.preRenderMapToChunks();
		var b = ig.system.getDrawPos(this.scroll.x),
		  c = ig.system.getDrawPos(this.scroll.y);
		if (this.repeat) var d = this.width * this.tilesize * ig.system.scale,
		  b = (b % d + d) % d,
		  d = this.height * this.tilesize * ig.system.scale,
		  c = (c % d + d) % d;
		var d = Math.max(Math.floor(b / this.chunkSize), 0),
		  e = Math.max(Math.floor(c / this.chunkSize), 0),
		  f = Math.ceil((b + ig.system.realWidth) / this.chunkSize),
		  j = Math.ceil((c + ig.system.realHeight) / this.chunkSize),
		  n = this.preRenderedChunks[0].length,
		  m = this.preRenderedChunks.length;
		this.repeat || (f = Math.min(f, n), j = Math.min(j, m));
		for (var g = 0; e < j; e++) {
		  for (var s = 0, A = d; A < f; A++) {
			var B = this.preRenderedChunks[e % m][A % n],
			  C = -b + A * this.chunkSize - s,
			  D = -c + e * this.chunkSize - g;
			ig.system.context.drawImage(B, C, D);
			ig.Image.drawCount++;
			this.debugChunks && (ig.system.context.strokeStyle = "#f0f", ig.system.context.strokeRect(C, D, this.chunkSize, this.chunkSize));
			this.repeat && B.width < this.chunkSize && C + B.width < ig.system.realWidth && (s += this.chunkSize - B.width, f++);
		  }
		  this.repeat && B.height < this.chunkSize && D + B.height < ig.system.realHeight && (g += this.chunkSize - B.height, j++);
		}
	  },
	  drawTiled: function () {
		for (var b = 0, c = null, d = (this.scroll.x / this.tilesize).toInt(), e = (this.scroll.y / this.tilesize).toInt(), f = this.scroll.x % this.tilesize, j = this.scroll.y % this.tilesize, n = -f - this.tilesize, f = ig.system.width + this.tilesize - f, m = ig.system.height + this.tilesize - j, g = -1, j = -j - this.tilesize; j < m; g++, j += this.tilesize) {
		  var s = g + e;
		  if (s >= this.height || 0 > s) {
			if (!this.repeat) continue;
			s = (s % this.height + this.height) % this.height;
		  }
		  for (var A = -1, B = n; B < f; A++, B += this.tilesize) {
			b = A + d;
			if (b >= this.width || 0 > b) {
			  if (!this.repeat) continue;
			  b = (b % this.width + this.width) % this.width;
			}
			if (b = this.data[s][b]) (c = this.anims[b - 1]) ? c.draw(B, j) : this.tiles.drawTile(B, j, b - 1, this.tilesize);
		  }
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("impact.game").requires("impact.impact", "impact.entity", "impact.collision-map", "impact.background-map").defines(function () {
	ig.Game = ig.Class.extend({
	  clearColor: "#000000",
	  gravity: 0,
	  screen: {
		x: 0,
		y: 0
	  },
	  _rscreen: {
		x: 0,
		y: 0
	  },
	  entities: [],
	  namedEntities: {},
	  collisionMap: ig.CollisionMap.staticNoCollision,
	  backgroundMaps: [],
	  backgroundAnims: {},
	  autoSort: !1,
	  sortBy: null,
	  cellSize: 64,
	  _deferredKill: [],
	  _levelToLoad: null,
	  _doSortEntities: !1,
	  staticInstantiate: function () {
		this.sortBy = this.sortBy || ig.Game.SORT.Z_INDEX;
		ig.game = this;
		return null;
	  },
	  loadLevel: function (b) {
		this.screen = {
		  x: 0,
		  y: 0
		};
		this.entities = [];
		this.namedEntities = {};
		for (var c = 0; c < b.entities.length; c++) {
		  var d = b.entities[c];
		  this.spawnEntity(d.type, d.x, d.y, d.settings);
		}
		this.sortEntities();
		this.collisionMap = ig.CollisionMap.staticNoCollision;
		this.backgroundMaps = [];
		for (c = 0; c < b.layer.length; c++) if (d = b.layer[c], "collision" == d.name) this.collisionMap = new ig.CollisionMap(d.tilesize, d.data);else {
		  var e = new ig.BackgroundMap(d.tilesize, d.data, d.tilesetName);
		  e.anims = this.backgroundAnims[d.tilesetName] || {};
		  e.repeat = d.repeat;
		  e.distance = d.distance;
		  e.foreground = !!d.foreground;
		  e.preRender = !!d.preRender;
		  e.name = d.name;
		  this.backgroundMaps.push(e);
		}
		for (c = 0; c < this.entities.length; c++) this.entities[c].ready();
	  },
	  loadLevelDeferred: function (b) {
		this._levelToLoad = b;
	  },
	  getMapByName: function (b) {
		if ("collision" == b) return this.collisionMap;
		for (var c = 0; c < this.backgroundMaps.length; c++) if (this.backgroundMaps[c].name == b) return this.backgroundMaps[c];
		return null;
	  },
	  getEntityByName: function (b) {
		return this.namedEntities[b];
	  },
	  getEntitiesByType: function (b) {
		b = "string" === typeof b ? ig.global[b] : b;
		for (var c = [], d = 0; d < this.entities.length; d++) {
		  var e = this.entities[d];
		  e instanceof b && !e._killed && c.push(e);
		}
		return c;
	  },
	  spawnEntity: function (b, c, d, e) {
		var f = "string" === typeof b ? ig.global[b] : b;
		if (!f) throw "Can't spawn entity of type " + b;
		b = new f(c, d, e || {});
		this.entities.push(b);
		b.name && (this.namedEntities[b.name] = b);
		return b;
	  },
	  sortEntities: function () {
		this.entities.sort(this.sortBy);
	  },
	  sortEntitiesDeferred: function () {
		this._doSortEntities = !0;
	  },
	  removeEntity: function (b) {
		b.name && delete this.namedEntities[b.name];
		b._killed = !0;
		b.type = ig.Entity.TYPE.NONE;
		b.checkAgainst = ig.Entity.TYPE.NONE;
		b.collides = ig.Entity.COLLIDES.NEVER;
		this._deferredKill.push(b);
	  },
	  run: function () {
		this.update();
		this.draw();
	  },
	  update: function () {
		this._levelToLoad && (this.loadLevel(this._levelToLoad), this._levelToLoad = null);
		this.updateEntities();
		this.checkEntities();
		for (var b = 0; b < this._deferredKill.length; b++) this._deferredKill[b].erase(), this.entities.erase(this._deferredKill[b]);
		this._deferredKill = [];
		if (this._doSortEntities || this.autoSort) this.sortEntities(), this._doSortEntities = !1;
		for (var c in this.backgroundAnims) {
		  var b = this.backgroundAnims[c],
			d;
		  for (d in b) b[d].update();
		}
	  },
	  updateEntities: function () {
		for (var b = 0; b < this.entities.length; b++) {
		  var c = this.entities[b];
		  c._killed || c.update();
		}
	  },
	  draw: function () {
		this.clearColor && ig.system.clear(this.clearColor);
		this._rscreen.x = ig.system.getDrawPos(this.screen.x) / ig.system.scale;
		this._rscreen.y = ig.system.getDrawPos(this.screen.y) / ig.system.scale;
		var b;
		for (b = 0; b < this.backgroundMaps.length; b++) {
		  var c = this.backgroundMaps[b];
		  if (c.foreground) break;
		  c.setScreenPos(this.screen.x, this.screen.y);
		  c.draw();
		}
		this.drawEntities();
		for (b; b < this.backgroundMaps.length; b++) c = this.backgroundMaps[b], c.setScreenPos(this.screen.x, this.screen.y), c.draw();
	  },
	  drawEntities: function () {
		for (var b = 0; b < this.entities.length; b++) this.entities[b].draw();
	  },
	  checkEntities: function () {
		for (var b = {}, c = 0; c < this.entities.length; c++) {
		  var d = this.entities[c];
		  if (!(d.type == ig.Entity.TYPE.NONE && d.checkAgainst == ig.Entity.TYPE.NONE && d.collides == ig.Entity.COLLIDES.NEVER)) for (var e = {}, f = Math.floor(d.pos.y / this.cellSize), j = Math.floor((d.pos.x + d.size.x) / this.cellSize) + 1, n = Math.floor((d.pos.y + d.size.y) / this.cellSize) + 1, m = Math.floor(d.pos.x / this.cellSize); m < j; m++) for (var g = f; g < n; g++) if (b[m]) {
			if (b[m][g]) {
			  for (var s = b[m][g], A = 0; A < s.length; A++) d.touches(s[A]) && !e[s[A].id] && (e[s[A].id] = !0, ig.Entity.checkPair(d, s[A]));
			  s.push(d);
			} else b[m][g] = [d];
		  } else b[m] = {}, b[m][g] = [d];
		}
	  }
	});
	ig.Game.SORT = {
	  Z_INDEX: function (b, c) {
		return b.zIndex - c.zIndex;
	  },
	  POS_X: function (b, c) {
		return b.pos.x + b.size.x - (c.pos.x + c.size.x);
	  },
	  POS_Y: function (b, c) {
		return b.pos.y + b.size.y - (c.pos.y + c.size.y);
	  }
	};
  });
  var Box2D = {
	SCALE: 0.1
  };
  (function (b, c) {
	function d() {}
	!(Object.prototype.defineProperty instanceof Function) && Object.prototype.__defineGetter__ instanceof Function && Object.prototype.__defineSetter__ instanceof Function && (Object.defineProperty = function (b, c, d) {
	  d.get instanceof Function && b.__defineGetter__(c, d.get);
	  d.set instanceof Function && b.__defineSetter__(c, d.set);
	});
	b.inherit = function (b, c) {
	  d.prototype = c.prototype;
	  b.prototype = new d();
	  b.prototype.constructor = b;
	};
	b.generateCallback = function (b, c) {
	  return function () {
		c.apply(b, arguments);
	  };
	};
	b.NVector = function (b) {
	  b === c && (b = 0);
	  for (var d = Array(b || 0), j = 0; j < b; ++j) d[j] = 0;
	  return d;
	};
	b.is = function (b, d) {
	  return null === b ? !1 : d instanceof Function && b instanceof d || b.constructor.__implements != c && b.constructor.__implements[d] ? !0 : !1;
	};
	b.parseUInt = function (b) {
	  return Math.abs(parseInt(b));
	};
  })(Box2D);
  var Vector = Array,
	Vector_a2j_Number = Box2D.NVector;
  "undefined" === typeof Box2D && (Box2D = {});
  "undefined" === typeof Box2D.Collision && (Box2D.Collision = {});
  "undefined" === typeof Box2D.Collision.Shapes && (Box2D.Collision.Shapes = {});
  "undefined" === typeof Box2D.Common && (Box2D.Common = {});
  "undefined" === typeof Box2D.Common.Math && (Box2D.Common.Math = {});
  "undefined" === typeof Box2D.Dynamics && (Box2D.Dynamics = {});
  "undefined" === typeof Box2D.Dynamics.Contacts && (Box2D.Dynamics.Contacts = {});
  "undefined" === typeof Box2D.Dynamics.Controllers && (Box2D.Dynamics.Controllers = {});
  "undefined" === typeof Box2D.Dynamics.Joints && (Box2D.Dynamics.Joints = {});
  (function () {
	function b() {
	  b.b2AABB.apply(this, arguments);
	}
	function c() {
	  c.b2Bound.apply(this, arguments);
	}
	function d() {
	  d.b2BoundValues.apply(this, arguments);
	  this.constructor === d && this.b2BoundValues.apply(this, arguments);
	}
	function e() {
	  e.b2Collision.apply(this, arguments);
	}
	function f() {
	  f.b2ContactID.apply(this, arguments);
	  this.constructor === f && this.b2ContactID.apply(this, arguments);
	}
	function j() {
	  j.b2ContactPoint.apply(this, arguments);
	}
	function n() {
	  n.b2Distance.apply(this, arguments);
	}
	function m() {
	  m.b2DistanceInput.apply(this, arguments);
	}
	function g() {
	  g.b2DistanceOutput.apply(this, arguments);
	}
	function s() {
	  s.b2DistanceProxy.apply(this, arguments);
	}
	function A() {
	  A.b2DynamicTree.apply(this, arguments);
	  this.constructor === A && this.b2DynamicTree.apply(this, arguments);
	}
	function B() {
	  B.b2DynamicTreeBroadPhase.apply(this, arguments);
	}
	function C() {
	  C.b2DynamicTreeNode.apply(this, arguments);
	}
	function D() {
	  D.b2DynamicTreePair.apply(this, arguments);
	}
	function F() {
	  F.b2Manifold.apply(this, arguments);
	  this.constructor === F && this.b2Manifold.apply(this, arguments);
	}
	function G() {
	  G.b2ManifoldPoint.apply(this, arguments);
	  this.constructor === G && this.b2ManifoldPoint.apply(this, arguments);
	}
	function u() {
	  u.b2Point.apply(this, arguments);
	}
	function H() {
	  H.b2RayCastInput.apply(this, arguments);
	  this.constructor === H && this.b2RayCastInput.apply(this, arguments);
	}
	function M() {
	  M.b2RayCastOutput.apply(this, arguments);
	}
	function N() {
	  N.b2Segment.apply(this, arguments);
	}
	function P() {
	  P.b2SeparationFunction.apply(this, arguments);
	}
	function S() {
	  S.b2Simplex.apply(this, arguments);
	  this.constructor === S && this.b2Simplex.apply(this, arguments);
	}
	function K() {
	  K.b2SimplexCache.apply(this, arguments);
	}
	function ha() {
	  ha.b2SimplexVertex.apply(this, arguments);
	}
	function Q() {
	  Q.b2TimeOfImpact.apply(this, arguments);
	}
	function R() {
	  R.b2TOIInput.apply(this, arguments);
	}
	function ca() {
	  ca.b2WorldManifold.apply(this, arguments);
	  this.constructor === ca && this.b2WorldManifold.apply(this, arguments);
	}
	function W() {
	  W.ClipVertex.apply(this, arguments);
	}
	function t() {
	  t.Features.apply(this, arguments);
	}
	function z() {
	  z.b2CircleShape.apply(this, arguments);
	  this.constructor === z && this.b2CircleShape.apply(this, arguments);
	}
	function I() {
	  I.b2EdgeChainDef.apply(this, arguments);
	  this.constructor === I && this.b2EdgeChainDef.apply(this, arguments);
	}
	function E() {
	  E.b2EdgeShape.apply(this, arguments);
	  this.constructor === E && this.b2EdgeShape.apply(this, arguments);
	}
	function J() {
	  J.b2MassData.apply(this, arguments);
	}
	function ba() {
	  ba.b2PolygonShape.apply(this, arguments);
	  this.constructor === ba && this.b2PolygonShape.apply(this, arguments);
	}
	function T() {
	  T.b2Shape.apply(this, arguments);
	  this.constructor === T && this.b2Shape.apply(this, arguments);
	}
	function l() {
	  l.b2Color.apply(this, arguments);
	  this.constructor === l && this.b2Color.apply(this, arguments);
	}
	function p() {
	  p.b2Settings.apply(this, arguments);
	}
	function L() {
	  L.b2Mat22.apply(this, arguments);
	  this.constructor === L && this.b2Mat22.apply(this, arguments);
	}
	function r() {
	  r.b2Mat33.apply(this, arguments);
	  this.constructor === r && this.b2Mat33.apply(this, arguments);
	}
	function O() {
	  O.b2Math.apply(this, arguments);
	}
	function X() {
	  X.b2Sweep.apply(this, arguments);
	}
	function ia() {
	  ia.b2Transform.apply(this, arguments);
	  this.constructor === ia && this.b2Transform.apply(this, arguments);
	}
	function ja() {
	  ja.b2Vec2.apply(this, arguments);
	  this.constructor === ja && this.b2Vec2.apply(this, arguments);
	}
	function ma() {
	  ma.b2Vec3.apply(this, arguments);
	  this.constructor === ma && this.b2Vec3.apply(this, arguments);
	}
	function sa() {
	  sa.b2Body.apply(this, arguments);
	  this.constructor === sa && this.b2Body.apply(this, arguments);
	}
	function pa() {
	  pa.b2BodyDef.apply(this, arguments);
	  this.constructor === pa && this.b2BodyDef.apply(this, arguments);
	}
	function wa() {
	  wa.b2ContactFilter.apply(this, arguments);
	}
	function Z() {
	  Z.b2ContactImpulse.apply(this, arguments);
	}
	function Fb() {
	  Fb.b2ContactListener.apply(this, arguments);
	}
	function Aa() {
	  Aa.b2ContactManager.apply(this, arguments);
	  this.constructor === Aa && this.b2ContactManager.apply(this, arguments);
	}
	function cb() {
	  cb.b2DebugDraw.apply(this, arguments);
	  this.constructor === cb && this.b2DebugDraw.apply(this, arguments);
	}
	function eb() {
	  eb.b2DestructionListener.apply(this, arguments);
	}
	function La() {
	  La.b2FilterData.apply(this, arguments);
	}
	function Ma() {
	  Ma.b2Fixture.apply(this, arguments);
	  this.constructor === Ma && this.b2Fixture.apply(this, arguments);
	}
	function fb() {
	  fb.b2FixtureDef.apply(this, arguments);
	  this.constructor === fb && this.b2FixtureDef.apply(this, arguments);
	}
	function Na() {
	  Na.b2Island.apply(this, arguments);
	  this.constructor === Na && this.b2Island.apply(this, arguments);
	}
	function pb() {
	  pb.b2TimeStep.apply(this, arguments);
	}
	function qb() {
	  qb.b2World.apply(this, arguments);
	  this.constructor === qb && this.b2World.apply(this, arguments);
	}
	function fa() {
	  fa.b2CircleContact.apply(this, arguments);
	}
	function q() {
	  q.b2Contact.apply(this, arguments);
	  this.constructor === q && this.b2Contact.apply(this, arguments);
	}
	function rb() {
	  rb.b2ContactConstraint.apply(this, arguments);
	  this.constructor === rb && this.b2ContactConstraint.apply(this, arguments);
	}
	function Gb() {
	  Gb.b2ContactConstraintPoint.apply(this, arguments);
	}
	function Hb() {
	  Hb.b2ContactEdge.apply(this, arguments);
	}
	function sb() {
	  sb.b2ContactFactory.apply(this, arguments);
	  this.constructor === sb && this.b2ContactFactory.apply(this, arguments);
	}
	function Ba() {
	  Ba.b2ContactRegister.apply(this, arguments);
	}
	function gb() {
	  gb.b2ContactResult.apply(this, arguments);
	}
	function da() {
	  da.b2ContactSolver.apply(this, arguments);
	  this.constructor === da && this.b2ContactSolver.apply(this, arguments);
	}
	function jb() {
	  jb.b2EdgeAndCircleContact.apply(this, arguments);
	}
	function qa() {
	  qa.b2NullContact.apply(this, arguments);
	  this.constructor === qa && this.b2NullContact.apply(this, arguments);
	}
	function ta() {
	  ta.b2PolyAndCircleContact.apply(this, arguments);
	}
	function kb() {
	  kb.b2PolyAndEdgeContact.apply(this, arguments);
	}
	function ub() {
	  ub.b2PolygonContact.apply(this, arguments);
	}
	function vb() {
	  vb.b2PositionSolverManifold.apply(this, arguments);
	  this.constructor === vb && this.b2PositionSolverManifold.apply(this, arguments);
	}
	function Kb() {
	  Kb.b2BuoyancyController.apply(this, arguments);
	}
	function wb() {
	  wb.b2ConstantAccelController.apply(this, arguments);
	}
	function Ea() {
	  Ea.b2ConstantForceController.apply(this, arguments);
	}
	function hb() {
	  hb.b2Controller.apply(this, arguments);
	}
	function xb() {
	  xb.b2ControllerEdge.apply(this, arguments);
	}
	function Va() {
	  Va.b2GravityController.apply(this, arguments);
	}
	function Wa() {
	  Wa.b2TensorDampingController.apply(this, arguments);
	}
	function Xa() {
	  Xa.b2DistanceJoint.apply(this, arguments);
	  this.constructor === Xa && this.b2DistanceJoint.apply(this, arguments);
	}
	function Qa() {
	  Qa.b2DistanceJointDef.apply(this, arguments);
	  this.constructor === Qa && this.b2DistanceJointDef.apply(this, arguments);
	}
	function Ya() {
	  Ya.b2FrictionJoint.apply(this, arguments);
	  this.constructor === Ya && this.b2FrictionJoint.apply(this, arguments);
	}
	function $a() {
	  $a.b2FrictionJointDef.apply(this, arguments);
	  this.constructor === $a && this.b2FrictionJointDef.apply(this, arguments);
	}
	function Ga() {
	  Ga.b2GearJoint.apply(this, arguments);
	  this.constructor === Ga && this.b2GearJoint.apply(this, arguments);
	}
	function ga() {
	  ga.b2GearJointDef.apply(this, arguments);
	  this.constructor === ga && this.b2GearJointDef.apply(this, arguments);
	}
	function Y() {
	  Y.b2Jacobian.apply(this, arguments);
	}
	function Sa() {
	  Sa.b2Joint.apply(this, arguments);
	  this.constructor === Sa && this.b2Joint.apply(this, arguments);
	}
	function lb() {
	  lb.b2JointDef.apply(this, arguments);
	  this.constructor === lb && this.b2JointDef.apply(this, arguments);
	}
	function Pa() {
	  Pa.b2JointEdge.apply(this, arguments);
	}
	function ab() {
	  ab.b2LineJoint.apply(this, arguments);
	  this.constructor === ab && this.b2LineJoint.apply(this, arguments);
	}
	function ib() {
	  ib.b2LineJointDef.apply(this, arguments);
	  this.constructor === ib && this.b2LineJointDef.apply(this, arguments);
	}
	function Ra() {
	  Ra.b2MouseJoint.apply(this, arguments);
	  this.constructor === Ra && this.b2MouseJoint.apply(this, arguments);
	}
	function za() {
	  za.b2MouseJointDef.apply(this, arguments);
	  this.constructor === za && this.b2MouseJointDef.apply(this, arguments);
	}
	function Ha() {
	  Ha.b2PrismaticJoint.apply(this, arguments);
	  this.constructor === Ha && this.b2PrismaticJoint.apply(this, arguments);
	}
	function ya() {
	  ya.b2PrismaticJointDef.apply(this, arguments);
	  this.constructor === ya && this.b2PrismaticJointDef.apply(this, arguments);
	}
	function aa() {
	  aa.b2PulleyJoint.apply(this, arguments);
	  this.constructor === aa && this.b2PulleyJoint.apply(this, arguments);
	}
	function oa() {
	  oa.b2PulleyJointDef.apply(this, arguments);
	  this.constructor === oa && this.b2PulleyJointDef.apply(this, arguments);
	}
	function na() {
	  na.b2RevoluteJoint.apply(this, arguments);
	  this.constructor === na && this.b2RevoluteJoint.apply(this, arguments);
	}
	function la() {
	  la.b2RevoluteJointDef.apply(this, arguments);
	  this.constructor === la && this.b2RevoluteJointDef.apply(this, arguments);
	}
	function Ca() {
	  Ca.b2WeldJoint.apply(this, arguments);
	  this.constructor === Ca && this.b2WeldJoint.apply(this, arguments);
	}
	function Ta() {
	  Ta.b2WeldJointDef.apply(this, arguments);
	  this.constructor === Ta && this.b2WeldJointDef.apply(this, arguments);
	}
	Box2D.Collision.IBroadPhase = "Box2D.Collision.IBroadPhase";
	Box2D.Collision.b2AABB = b;
	Box2D.Collision.b2Bound = c;
	Box2D.Collision.b2BoundValues = d;
	Box2D.Collision.b2Collision = e;
	Box2D.Collision.b2ContactID = f;
	Box2D.Collision.b2ContactPoint = j;
	Box2D.Collision.b2Distance = n;
	Box2D.Collision.b2DistanceInput = m;
	Box2D.Collision.b2DistanceOutput = g;
	Box2D.Collision.b2DistanceProxy = s;
	Box2D.Collision.b2DynamicTree = A;
	Box2D.Collision.b2DynamicTreeBroadPhase = B;
	Box2D.Collision.b2DynamicTreeNode = C;
	Box2D.Collision.b2DynamicTreePair = D;
	Box2D.Collision.b2Manifold = F;
	Box2D.Collision.b2ManifoldPoint = G;
	Box2D.Collision.b2Point = u;
	Box2D.Collision.b2RayCastInput = H;
	Box2D.Collision.b2RayCastOutput = M;
	Box2D.Collision.b2Segment = N;
	Box2D.Collision.b2SeparationFunction = P;
	Box2D.Collision.b2Simplex = S;
	Box2D.Collision.b2SimplexCache = K;
	Box2D.Collision.b2SimplexVertex = ha;
	Box2D.Collision.b2TimeOfImpact = Q;
	Box2D.Collision.b2TOIInput = R;
	Box2D.Collision.b2WorldManifold = ca;
	Box2D.Collision.ClipVertex = W;
	Box2D.Collision.Features = t;
	Box2D.Collision.Shapes.b2CircleShape = z;
	Box2D.Collision.Shapes.b2EdgeChainDef = I;
	Box2D.Collision.Shapes.b2EdgeShape = E;
	Box2D.Collision.Shapes.b2MassData = J;
	Box2D.Collision.Shapes.b2PolygonShape = ba;
	Box2D.Collision.Shapes.b2Shape = T;
	Box2D.Common.b2internal = "Box2D.Common.b2internal";
	Box2D.Common.b2Color = l;
	Box2D.Common.b2Settings = p;
	Box2D.Common.Math.b2Mat22 = L;
	Box2D.Common.Math.b2Mat33 = r;
	Box2D.Common.Math.b2Math = O;
	Box2D.Common.Math.b2Sweep = X;
	Box2D.Common.Math.b2Transform = ia;
	Box2D.Common.Math.b2Vec2 = ja;
	Box2D.Common.Math.b2Vec3 = ma;
	Box2D.Dynamics.b2Body = sa;
	Box2D.Dynamics.b2BodyDef = pa;
	Box2D.Dynamics.b2ContactFilter = wa;
	Box2D.Dynamics.b2ContactImpulse = Z;
	Box2D.Dynamics.b2ContactListener = Fb;
	Box2D.Dynamics.b2ContactManager = Aa;
	Box2D.Dynamics.b2DebugDraw = cb;
	Box2D.Dynamics.b2DestructionListener = eb;
	Box2D.Dynamics.b2FilterData = La;
	Box2D.Dynamics.b2Fixture = Ma;
	Box2D.Dynamics.b2FixtureDef = fb;
	Box2D.Dynamics.b2Island = Na;
	Box2D.Dynamics.b2TimeStep = pb;
	Box2D.Dynamics.b2World = qb;
	Box2D.Dynamics.Contacts.b2CircleContact = fa;
	Box2D.Dynamics.Contacts.b2Contact = q;
	Box2D.Dynamics.Contacts.b2ContactConstraint = rb;
	Box2D.Dynamics.Contacts.b2ContactConstraintPoint = Gb;
	Box2D.Dynamics.Contacts.b2ContactEdge = Hb;
	Box2D.Dynamics.Contacts.b2ContactFactory = sb;
	Box2D.Dynamics.Contacts.b2ContactRegister = Ba;
	Box2D.Dynamics.Contacts.b2ContactResult = gb;
	Box2D.Dynamics.Contacts.b2ContactSolver = da;
	Box2D.Dynamics.Contacts.b2EdgeAndCircleContact = jb;
	Box2D.Dynamics.Contacts.b2NullContact = qa;
	Box2D.Dynamics.Contacts.b2PolyAndCircleContact = ta;
	Box2D.Dynamics.Contacts.b2PolyAndEdgeContact = kb;
	Box2D.Dynamics.Contacts.b2PolygonContact = ub;
	Box2D.Dynamics.Contacts.b2PositionSolverManifold = vb;
	Box2D.Dynamics.Controllers.b2BuoyancyController = Kb;
	Box2D.Dynamics.Controllers.b2ConstantAccelController = wb;
	Box2D.Dynamics.Controllers.b2ConstantForceController = Ea;
	Box2D.Dynamics.Controllers.b2Controller = hb;
	Box2D.Dynamics.Controllers.b2ControllerEdge = xb;
	Box2D.Dynamics.Controllers.b2GravityController = Va;
	Box2D.Dynamics.Controllers.b2TensorDampingController = Wa;
	Box2D.Dynamics.Joints.b2DistanceJoint = Xa;
	Box2D.Dynamics.Joints.b2DistanceJointDef = Qa;
	Box2D.Dynamics.Joints.b2FrictionJoint = Ya;
	Box2D.Dynamics.Joints.b2FrictionJointDef = $a;
	Box2D.Dynamics.Joints.b2GearJoint = Ga;
	Box2D.Dynamics.Joints.b2GearJointDef = ga;
	Box2D.Dynamics.Joints.b2Jacobian = Y;
	Box2D.Dynamics.Joints.b2Joint = Sa;
	Box2D.Dynamics.Joints.b2JointDef = lb;
	Box2D.Dynamics.Joints.b2JointEdge = Pa;
	Box2D.Dynamics.Joints.b2LineJoint = ab;
	Box2D.Dynamics.Joints.b2LineJointDef = ib;
	Box2D.Dynamics.Joints.b2MouseJoint = Ra;
	Box2D.Dynamics.Joints.b2MouseJointDef = za;
	Box2D.Dynamics.Joints.b2PrismaticJoint = Ha;
	Box2D.Dynamics.Joints.b2PrismaticJointDef = ya;
	Box2D.Dynamics.Joints.b2PulleyJoint = aa;
	Box2D.Dynamics.Joints.b2PulleyJointDef = oa;
	Box2D.Dynamics.Joints.b2RevoluteJoint = na;
	Box2D.Dynamics.Joints.b2RevoluteJointDef = la;
	Box2D.Dynamics.Joints.b2WeldJoint = Ca;
	Box2D.Dynamics.Joints.b2WeldJointDef = Ta;
  })();
  Box2D.postDefs = [];
  (function () {
	var b = Box2D.Collision.Shapes.b2CircleShape,
	  c = Box2D.Collision.Shapes.b2PolygonShape,
	  d = Box2D.Collision.Shapes.b2Shape,
	  e = Box2D.Common.b2Settings,
	  f = Box2D.Common.Math.b2Math,
	  j = Box2D.Common.Math.b2Sweep,
	  n = Box2D.Common.Math.b2Transform,
	  m = Box2D.Common.Math.b2Vec2,
	  g = Box2D.Collision.b2AABB,
	  s = Box2D.Collision.b2Bound,
	  A = Box2D.Collision.b2BoundValues,
	  B = Box2D.Collision.b2Collision,
	  C = Box2D.Collision.b2ContactID,
	  D = Box2D.Collision.b2ContactPoint,
	  F = Box2D.Collision.b2Distance,
	  G = Box2D.Collision.b2DistanceInput,
	  u = Box2D.Collision.b2DistanceOutput,
	  H = Box2D.Collision.b2DistanceProxy,
	  M = Box2D.Collision.b2DynamicTree,
	  N = Box2D.Collision.b2DynamicTreeBroadPhase,
	  P = Box2D.Collision.b2DynamicTreeNode,
	  S = Box2D.Collision.b2DynamicTreePair,
	  K = Box2D.Collision.b2Manifold,
	  ha = Box2D.Collision.b2ManifoldPoint,
	  Q = Box2D.Collision.b2Point,
	  R = Box2D.Collision.b2RayCastInput,
	  ca = Box2D.Collision.b2RayCastOutput,
	  W = Box2D.Collision.b2Segment,
	  t = Box2D.Collision.b2SeparationFunction,
	  z = Box2D.Collision.b2Simplex,
	  I = Box2D.Collision.b2SimplexCache,
	  E = Box2D.Collision.b2SimplexVertex,
	  J = Box2D.Collision.b2TimeOfImpact,
	  ba = Box2D.Collision.b2TOIInput,
	  T = Box2D.Collision.b2WorldManifold,
	  l = Box2D.Collision.ClipVertex,
	  p = Box2D.Collision.Features,
	  L = Box2D.Collision.IBroadPhase;
	g.b2AABB = function () {
	  this.lowerBound = new m();
	  this.upperBound = new m();
	};
	g.prototype.IsValid = function () {
	  var b = this.upperBound.y - this.lowerBound.y;
	  return 0 <= this.upperBound.x - this.lowerBound.x && 0 <= b && this.lowerBound.IsValid() && this.upperBound.IsValid();
	};
	g.prototype.GetCenter = function () {
	  return new m((this.lowerBound.x + this.upperBound.x) / 2, (this.lowerBound.y + this.upperBound.y) / 2);
	};
	g.prototype.GetExtents = function () {
	  return new m((this.upperBound.x - this.lowerBound.x) / 2, (this.upperBound.y - this.lowerBound.y) / 2);
	};
	g.prototype.Contains = function (b) {
	  return this.lowerBound.x <= b.lowerBound.x && this.lowerBound.y <= b.lowerBound.y && b.upperBound.x <= this.upperBound.x && b.upperBound.y <= this.upperBound.y;
	};
	g.prototype.RayCast = function (b, c) {
	  var d = -Number.MAX_VALUE,
		l = Number.MAX_VALUE,
		e = c.p1.x,
		f = c.p1.y,
		g = c.p2.x - c.p1.x,
		j = c.p2.y - c.p1.y,
		p = Math.abs(j),
		t = b.normal,
		m = 0,
		z = 0,
		E = 0;
	  if (Math.abs(g) < Number.MIN_VALUE) {
		if (e < this.lowerBound.x || this.upperBound.x < e) return !1;
	  } else if (m = 1 / g, z = (this.lowerBound.x - e) * m, m *= this.upperBound.x - e, E = -1, z > m && (E = z, z = m, m = E, E = 1), z > d && (t.x = E, t.y = 0, d = z), l = Math.min(l, m), d > l) return !1;
	  if (p < Number.MIN_VALUE) {
		if (f < this.lowerBound.y || this.upperBound.y < f) return !1;
	  } else if (m = 1 / j, z = (this.lowerBound.y - f) * m, m *= this.upperBound.y - f, E = -1, z > m && (E = z, z = m, m = E, E = 1), z > d && (t.y = E, t.x = 0, d = z), l = Math.min(l, m), d > l) return !1;
	  b.fraction = d;
	  return !0;
	};
	g.prototype.TestOverlap = function (b) {
	  var c = b.lowerBound.y - this.upperBound.y,
		d = this.lowerBound.y - b.upperBound.y;
	  return 0 < b.lowerBound.x - this.upperBound.x || 0 < c || 0 < this.lowerBound.x - b.upperBound.x || 0 < d ? !1 : !0;
	};
	g.Combine = function (b, c) {
	  var d = new g();
	  d.Combine(b, c);
	  return d;
	};
	g.prototype.Combine = function (b, c) {
	  this.lowerBound.x = Math.min(b.lowerBound.x, c.lowerBound.x);
	  this.lowerBound.y = Math.min(b.lowerBound.y, c.lowerBound.y);
	  this.upperBound.x = Math.max(b.upperBound.x, c.upperBound.x);
	  this.upperBound.y = Math.max(b.upperBound.y, c.upperBound.y);
	};
	s.b2Bound = function () {};
	s.prototype.IsLower = function () {
	  return 0 == (this.value & 1);
	};
	s.prototype.IsUpper = function () {
	  return 1 == (this.value & 1);
	};
	s.prototype.Swap = function (b) {
	  var c = this.value,
		d = this.proxy,
		l = this.stabbingCount;
	  this.value = b.value;
	  this.proxy = b.proxy;
	  this.stabbingCount = b.stabbingCount;
	  b.value = c;
	  b.proxy = d;
	  b.stabbingCount = l;
	};
	A.b2BoundValues = function () {};
	A.prototype.b2BoundValues = function () {
	  this.lowerValues = new Vector_a2j_Number();
	  this.lowerValues[0] = 0;
	  this.lowerValues[1] = 0;
	  this.upperValues = new Vector_a2j_Number();
	  this.upperValues[0] = 0;
	  this.upperValues[1] = 0;
	};
	B.b2Collision = function () {};
	B.ClipSegmentToLine = function (b, c, d, l) {
	  void 0 === l && (l = 0);
	  var e,
		f = 0;
	  e = c[0];
	  var g = e.v;
	  e = c[1];
	  var j = e.v,
		p = d.x * g.x + d.y * g.y - l;
	  e = d.x * j.x + d.y * j.y - l;
	  0 >= p && b[f++].Set(c[0]);
	  0 >= e && b[f++].Set(c[1]);
	  0 > p * e && (d = p / (p - e), e = b[f], e = e.v, e.x = g.x + d * (j.x - g.x), e.y = g.y + d * (j.y - g.y), e = b[f], e.id = (0 < p ? c[0] : c[1]).id, ++f);
	  return f;
	};
	B.EdgeSeparation = function (b, c, d, l, e) {
	  void 0 === d && (d = 0);
	  parseInt(b.m_vertexCount);
	  var f = b.m_vertices;
	  b = b.m_normals;
	  var g = parseInt(l.m_vertexCount),
		j = l.m_vertices,
		p,
		t;
	  p = c.R;
	  t = b[d];
	  b = p.col1.x * t.x + p.col2.x * t.y;
	  l = p.col1.y * t.x + p.col2.y * t.y;
	  p = e.R;
	  var m = p.col1.x * b + p.col1.y * l;
	  p = p.col2.x * b + p.col2.y * l;
	  for (var z = 0, E = Number.MAX_VALUE, L = 0; L < g; ++L) t = j[L], t = t.x * m + t.y * p, t < E && (E = t, z = L);
	  t = f[d];
	  p = c.R;
	  d = c.position.x + (p.col1.x * t.x + p.col2.x * t.y);
	  c = c.position.y + (p.col1.y * t.x + p.col2.y * t.y);
	  t = j[z];
	  p = e.R;
	  f = e.position.x + (p.col1.x * t.x + p.col2.x * t.y);
	  e = e.position.y + (p.col1.y * t.x + p.col2.y * t.y);
	  return (f - d) * b + (e - c) * l;
	};
	B.FindMaxSeparation = function (b, c, d, l, e) {
	  var f = parseInt(c.m_vertexCount),
		g = c.m_normals,
		j,
		p;
	  p = e.R;
	  j = l.m_centroid;
	  var t = e.position.x + (p.col1.x * j.x + p.col2.x * j.y),
		m = e.position.y + (p.col1.y * j.x + p.col2.y * j.y);
	  p = d.R;
	  j = c.m_centroid;
	  t -= d.position.x + (p.col1.x * j.x + p.col2.x * j.y);
	  m -= d.position.y + (p.col1.y * j.x + p.col2.y * j.y);
	  p = t * d.R.col1.x + m * d.R.col1.y;
	  for (var m = t * d.R.col2.x + m * d.R.col2.y, t = 0, z = -Number.MAX_VALUE, E = 0; E < f; ++E) j = g[E], j = j.x * p + j.y * m, j > z && (z = j, t = E);
	  g = B.EdgeSeparation(c, d, t, l, e);
	  j = parseInt(0 <= t - 1 ? t - 1 : f - 1);
	  p = B.EdgeSeparation(c, d, j, l, e);
	  var m = parseInt(t + 1 < f ? t + 1 : 0),
		z = B.EdgeSeparation(c, d, m, l, e),
		L = 0,
		I = 0;
	  if (p > g && p > z) I = -1, E = j, L = p;else if (z > g) I = 1, E = m, L = z;else return b[0] = t, g;
	  for (;;) if (t = -1 == I ? 0 <= E - 1 ? E - 1 : f - 1 : E + 1 < f ? E + 1 : 0, g = B.EdgeSeparation(c, d, t, l, e), g > L) E = t, L = g;else break;
	  b[0] = E;
	  return L;
	};
	B.FindIncidentEdge = function (b, c, d, l, e, f) {
	  void 0 === l && (l = 0);
	  parseInt(c.m_vertexCount);
	  var g = c.m_normals,
		j = parseInt(e.m_vertexCount);
	  c = e.m_vertices;
	  e = e.m_normals;
	  var p;
	  p = d.R;
	  d = g[l];
	  var g = p.col1.x * d.x + p.col2.x * d.y,
		t = p.col1.y * d.x + p.col2.y * d.y;
	  p = f.R;
	  d = p.col1.x * g + p.col1.y * t;
	  t = p.col2.x * g + p.col2.y * t;
	  g = d;
	  p = 0;
	  for (var m = Number.MAX_VALUE, z = 0; z < j; ++z) d = e[z], d = g * d.x + t * d.y, d < m && (m = d, p = z);
	  e = parseInt(p);
	  g = parseInt(e + 1 < j ? e + 1 : 0);
	  j = b[0];
	  d = c[e];
	  p = f.R;
	  j.v.x = f.position.x + (p.col1.x * d.x + p.col2.x * d.y);
	  j.v.y = f.position.y + (p.col1.y * d.x + p.col2.y * d.y);
	  j.id.features.referenceEdge = l;
	  j.id.features.incidentEdge = e;
	  j.id.features.incidentVertex = 0;
	  j = b[1];
	  d = c[g];
	  p = f.R;
	  j.v.x = f.position.x + (p.col1.x * d.x + p.col2.x * d.y);
	  j.v.y = f.position.y + (p.col1.y * d.x + p.col2.y * d.y);
	  j.id.features.referenceEdge = l;
	  j.id.features.incidentEdge = g;
	  j.id.features.incidentVertex = 1;
	};
	B.MakeClipPointVector = function () {
	  var b = new Vector(2);
	  b[0] = new l();
	  b[1] = new l();
	  return b;
	};
	B.CollidePolygons = function (b, c, d, l, f) {
	  var g;
	  b.m_pointCount = 0;
	  var j = c.m_radius + l.m_radius;
	  B.s_edgeAO[0] = 0;
	  var p = B.FindMaxSeparation(B.s_edgeAO, c, d, l, f);
	  g = B.s_edgeAO[0];
	  if (!(p > j)) {
		var t;
		B.s_edgeBO[0] = 0;
		var m = B.FindMaxSeparation(B.s_edgeBO, l, f, c, d);
		t = B.s_edgeBO[0];
		if (!(m > j)) {
		  var z = 0,
			E = 0;
		  m > 0.98 * p + 0.001 ? (p = l, l = c, c = f, z = t, b.m_type = K.e_faceB, E = 1) : (p = c, c = d, d = f, z = g, b.m_type = K.e_faceA, E = 0);
		  g = B.s_incidentEdge;
		  B.FindIncidentEdge(g, p, c, z, l, d);
		  t = parseInt(p.m_vertexCount);
		  f = p.m_vertices;
		  var p = f[z],
			L;
		  L = z + 1 < t ? f[parseInt(z + 1)] : f[0];
		  z = B.s_localTangent;
		  z.Set(L.x - p.x, L.y - p.y);
		  z.Normalize();
		  f = B.s_localNormal;
		  f.x = z.y;
		  f.y = -z.x;
		  l = B.s_planePoint;
		  l.Set(0.5 * (p.x + L.x), 0.5 * (p.y + L.y));
		  m = B.s_tangent;
		  t = c.R;
		  m.x = t.col1.x * z.x + t.col2.x * z.y;
		  m.y = t.col1.y * z.x + t.col2.y * z.y;
		  var I = B.s_tangent2;
		  I.x = -m.x;
		  I.y = -m.y;
		  z = B.s_normal;
		  z.x = m.y;
		  z.y = -m.x;
		  var u = B.s_v11,
			J = B.s_v12;
		  u.x = c.position.x + (t.col1.x * p.x + t.col2.x * p.y);
		  u.y = c.position.y + (t.col1.y * p.x + t.col2.y * p.y);
		  J.x = c.position.x + (t.col1.x * L.x + t.col2.x * L.y);
		  J.y = c.position.y + (t.col1.y * L.x + t.col2.y * L.y);
		  c = z.x * u.x + z.y * u.y;
		  t = m.x * J.x + m.y * J.y + j;
		  L = B.s_clipPoints1;
		  p = B.s_clipPoints2;
		  J = B.ClipSegmentToLine(L, g, I, -m.x * u.x - m.y * u.y + j);
		  if (!(2 > J) && (J = B.ClipSegmentToLine(p, L, m, t), !(2 > J))) {
			b.m_localPlaneNormal.SetV(f);
			b.m_localPoint.SetV(l);
			for (l = f = 0; l < e.b2_maxManifoldPoints; ++l) g = p[l], z.x * g.v.x + z.y * g.v.y - c <= j && (m = b.m_points[f], t = d.R, I = g.v.x - d.position.x, u = g.v.y - d.position.y, m.m_localPoint.x = I * t.col1.x + u * t.col1.y, m.m_localPoint.y = I * t.col2.x + u * t.col2.y, m.m_id.Set(g.id), m.m_id.features.flip = E, ++f);
			b.m_pointCount = f;
		  }
		}
	  }
	};
	B.CollideCircles = function (b, c, d, l, e) {
	  b.m_pointCount = 0;
	  var f, g;
	  f = d.R;
	  g = c.m_p;
	  var p = d.position.x + (f.col1.x * g.x + f.col2.x * g.y);
	  d = d.position.y + (f.col1.y * g.x + f.col2.y * g.y);
	  f = e.R;
	  g = l.m_p;
	  p = e.position.x + (f.col1.x * g.x + f.col2.x * g.y) - p;
	  e = e.position.y + (f.col1.y * g.x + f.col2.y * g.y) - d;
	  f = c.m_radius + l.m_radius;
	  p * p + e * e > f * f || (b.m_type = K.e_circles, b.m_localPoint.SetV(c.m_p), b.m_localPlaneNormal.SetZero(), b.m_pointCount = 1, b.m_points[0].m_localPoint.SetV(l.m_p), b.m_points[0].m_id.key = 0);
	};
	B.CollidePolygonAndCircle = function (b, c, d, l, e) {
	  var f = b.m_pointCount = 0,
		g = 0,
		p,
		j;
	  j = e.R;
	  p = l.m_p;
	  var t = e.position.y + (j.col1.y * p.x + j.col2.y * p.y),
		f = e.position.x + (j.col1.x * p.x + j.col2.x * p.y) - d.position.x,
		g = t - d.position.y;
	  j = d.R;
	  d = f * j.col1.x + g * j.col1.y;
	  j = f * j.col2.x + g * j.col2.y;
	  var m = 0,
		t = -Number.MAX_VALUE;
	  e = c.m_radius + l.m_radius;
	  var z = parseInt(c.m_vertexCount),
		E = c.m_vertices;
	  c = c.m_normals;
	  for (var L = 0; L < z; ++L) {
		p = E[L];
		f = d - p.x;
		g = j - p.y;
		p = c[L];
		f = p.x * f + p.y * g;
		if (f > e) return;
		f > t && (t = f, m = L);
	  }
	  f = parseInt(m);
	  g = parseInt(f + 1 < z ? f + 1 : 0);
	  p = E[f];
	  E = E[g];
	  if (t < Number.MIN_VALUE) b.m_pointCount = 1, b.m_type = K.e_faceA, b.m_localPlaneNormal.SetV(c[m]), b.m_localPoint.x = 0.5 * (p.x + E.x), b.m_localPoint.y = 0.5 * (p.y + E.y);else if (t = (d - E.x) * (p.x - E.x) + (j - E.y) * (p.y - E.y), 0 >= (d - p.x) * (E.x - p.x) + (j - p.y) * (E.y - p.y)) {
		if ((d - p.x) * (d - p.x) + (j - p.y) * (j - p.y) > e * e) return;
		b.m_pointCount = 1;
		b.m_type = K.e_faceA;
		b.m_localPlaneNormal.x = d - p.x;
		b.m_localPlaneNormal.y = j - p.y;
		b.m_localPlaneNormal.Normalize();
		b.m_localPoint.SetV(p);
	  } else if (0 >= t) {
		if ((d - E.x) * (d - E.x) + (j - E.y) * (j - E.y) > e * e) return;
		b.m_pointCount = 1;
		b.m_type = K.e_faceA;
		b.m_localPlaneNormal.x = d - E.x;
		b.m_localPlaneNormal.y = j - E.y;
		b.m_localPlaneNormal.Normalize();
		b.m_localPoint.SetV(E);
	  } else {
		m = 0.5 * (p.x + E.x);
		p = 0.5 * (p.y + E.y);
		t = (d - m) * c[f].x + (j - p) * c[f].y;
		if (t > e) return;
		b.m_pointCount = 1;
		b.m_type = K.e_faceA;
		b.m_localPlaneNormal.x = c[f].x;
		b.m_localPlaneNormal.y = c[f].y;
		b.m_localPlaneNormal.Normalize();
		b.m_localPoint.Set(m, p);
	  }
	  b.m_points[0].m_localPoint.SetV(l.m_p);
	  b.m_points[0].m_id.key = 0;
	};
	B.TestOverlap = function (b, c) {
	  var d = c.lowerBound,
		l = b.upperBound,
		e = d.x - l.x,
		f = d.y - l.y,
		d = b.lowerBound,
		l = c.upperBound,
		g = d.y - l.y;
	  return 0 < e || 0 < f || 0 < d.x - l.x || 0 < g ? !1 : !0;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.b2Collision.s_incidentEdge = B.MakeClipPointVector();
	  Box2D.Collision.b2Collision.s_clipPoints1 = B.MakeClipPointVector();
	  Box2D.Collision.b2Collision.s_clipPoints2 = B.MakeClipPointVector();
	  Box2D.Collision.b2Collision.s_edgeAO = new Vector_a2j_Number(1);
	  Box2D.Collision.b2Collision.s_edgeBO = new Vector_a2j_Number(1);
	  Box2D.Collision.b2Collision.s_localTangent = new m();
	  Box2D.Collision.b2Collision.s_localNormal = new m();
	  Box2D.Collision.b2Collision.s_planePoint = new m();
	  Box2D.Collision.b2Collision.s_normal = new m();
	  Box2D.Collision.b2Collision.s_tangent = new m();
	  Box2D.Collision.b2Collision.s_tangent2 = new m();
	  Box2D.Collision.b2Collision.s_v11 = new m();
	  Box2D.Collision.b2Collision.s_v12 = new m();
	  Box2D.Collision.b2Collision.b2CollidePolyTempVec = new m();
	  Box2D.Collision.b2Collision.b2_nullFeature = 255;
	});
	C.b2ContactID = function () {
	  this.features = new p();
	};
	C.prototype.b2ContactID = function () {
	  this.features._m_id = this;
	};
	C.prototype.Set = function (b) {
	  this.key = b._key;
	};
	C.prototype.Copy = function () {
	  var b = new C();
	  b.key = this.key;
	  return b;
	};
	Object.defineProperty(C.prototype, "key", {
	  enumerable: !1,
	  configurable: !0,
	  get: function () {
		return this._key;
	  }
	});
	Object.defineProperty(C.prototype, "key", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._key = b;
		this.features._referenceEdge = this._key & 255;
		this.features._incidentEdge = (this._key & 65280) >> 8 & 255;
		this.features._incidentVertex = (this._key & 16711680) >> 16 & 255;
		this.features._flip = (this._key & 4278190080) >> 24 & 255;
	  }
	});
	D.b2ContactPoint = function () {
	  this.position = new m();
	  this.velocity = new m();
	  this.normal = new m();
	  this.id = new C();
	};
	F.b2Distance = function () {};
	F.Distance = function (b, c, d) {
	  ++F.b2_gjkCalls;
	  var l = d.proxyA,
		g = d.proxyB,
		p = d.transformA,
		j = d.transformB,
		t = F.s_simplex;
	  t.ReadCache(c, l, p, g, j);
	  var z = t.m_vertices,
		E = F.s_saveA,
		L = F.s_saveB,
		I = 0;
	  t.GetClosestPoint().LengthSquared();
	  for (var u = 0, J, T = 0; 20 > T;) {
		I = t.m_count;
		for (u = 0; u < I; u++) E[u] = z[u].indexA, L[u] = z[u].indexB;
		switch (t.m_count) {
		  case 1:
			break;
		  case 2:
			t.Solve2();
			break;
		  case 3:
			t.Solve3();
			break;
		  default:
			e.b2Assert(!1);
		}
		if (3 == t.m_count) break;
		J = t.GetClosestPoint();
		J.LengthSquared();
		u = t.GetSearchDirection();
		if (u.LengthSquared() < Number.MIN_VALUE * Number.MIN_VALUE) break;
		J = z[t.m_count];
		J.indexA = l.GetSupport(f.MulTMV(p.R, u.GetNegative()));
		J.wA = f.MulX(p, l.GetVertex(J.indexA));
		J.indexB = g.GetSupport(f.MulTMV(j.R, u));
		J.wB = f.MulX(j, g.GetVertex(J.indexB));
		J.w = f.SubtractVV(J.wB, J.wA);
		++T;
		++F.b2_gjkIters;
		for (var n = !1, u = 0; u < I; u++) if (J.indexA == E[u] && J.indexB == L[u]) {
		  n = !0;
		  break;
		}
		if (n) break;
		++t.m_count;
	  }
	  F.b2_gjkMaxIters = f.Max(F.b2_gjkMaxIters, T);
	  t.GetWitnessPoints(b.pointA, b.pointB);
	  b.distance = f.SubtractVV(b.pointA, b.pointB).Length();
	  b.iterations = T;
	  t.WriteCache(c);
	  d.useRadii && (c = l.m_radius, g = g.m_radius, b.distance > c + g && b.distance > Number.MIN_VALUE ? (b.distance -= c + g, d = f.SubtractVV(b.pointB, b.pointA), d.Normalize(), b.pointA.x += c * d.x, b.pointA.y += c * d.y, b.pointB.x -= g * d.x, b.pointB.y -= g * d.y) : (J = new m(), J.x = 0.5 * (b.pointA.x + b.pointB.x), J.y = 0.5 * (b.pointA.y + b.pointB.y), b.pointA.x = b.pointB.x = J.x, b.pointA.y = b.pointB.y = J.y, b.distance = 0));
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.b2Distance.s_simplex = new z();
	  Box2D.Collision.b2Distance.s_saveA = new Vector_a2j_Number(3);
	  Box2D.Collision.b2Distance.s_saveB = new Vector_a2j_Number(3);
	});
	G.b2DistanceInput = function () {};
	u.b2DistanceOutput = function () {
	  this.pointA = new m();
	  this.pointB = new m();
	};
	H.b2DistanceProxy = function () {};
	H.prototype.Set = function (l) {
	  switch (l.GetType()) {
		case d.e_circleShape:
		  l = l instanceof b ? l : null;
		  this.m_vertices = new Vector(1, !0);
		  this.m_vertices[0] = l.m_p;
		  this.m_count = 1;
		  this.m_radius = l.m_radius;
		  break;
		case d.e_polygonShape:
		  l = l instanceof c ? l : null;
		  this.m_vertices = l.m_vertices;
		  this.m_count = l.m_vertexCount;
		  this.m_radius = l.m_radius;
		  break;
		default:
		  e.b2Assert(!1);
	  }
	};
	H.prototype.GetSupport = function (b) {
	  for (var c = 0, d = this.m_vertices[0].x * b.x + this.m_vertices[0].y * b.y, l = 1; l < this.m_count; ++l) {
		var e = this.m_vertices[l].x * b.x + this.m_vertices[l].y * b.y;
		e > d && (c = l, d = e);
	  }
	  return c;
	};
	H.prototype.GetSupportVertex = function (b) {
	  for (var c = 0, d = this.m_vertices[0].x * b.x + this.m_vertices[0].y * b.y, l = 1; l < this.m_count; ++l) {
		var e = this.m_vertices[l].x * b.x + this.m_vertices[l].y * b.y;
		e > d && (c = l, d = e);
	  }
	  return this.m_vertices[c];
	};
	H.prototype.GetVertexCount = function () {
	  return this.m_count;
	};
	H.prototype.GetVertex = function (b) {
	  void 0 === b && (b = 0);
	  e.b2Assert(0 <= b && b < this.m_count);
	  return this.m_vertices[b];
	};
	M.b2DynamicTree = function () {};
	M.prototype.b2DynamicTree = function () {
	  this.m_freeList = this.m_root = null;
	  this.m_insertionCount = this.m_path = 0;
	};
	M.prototype.CreateProxy = function (b, c) {
	  var d = this.AllocateNode(),
		l = e.b2_aabbExtension,
		f = e.b2_aabbExtension;
	  d.aabb.lowerBound.x = b.lowerBound.x - l;
	  d.aabb.lowerBound.y = b.lowerBound.y - f;
	  d.aabb.upperBound.x = b.upperBound.x + l;
	  d.aabb.upperBound.y = b.upperBound.y + f;
	  d.userData = c;
	  this.InsertLeaf(d);
	  return d;
	};
	M.prototype.DestroyProxy = function (b) {
	  this.RemoveLeaf(b);
	  this.FreeNode(b);
	};
	M.prototype.MoveProxy = function (b, c, d) {
	  e.b2Assert(b.IsLeaf());
	  if (b.aabb.Contains(c)) return !1;
	  this.RemoveLeaf(b);
	  var l = e.b2_aabbExtension + e.b2_aabbMultiplier * (0 < d.x ? d.x : -d.x);
	  d = e.b2_aabbExtension + e.b2_aabbMultiplier * (0 < d.y ? d.y : -d.y);
	  b.aabb.lowerBound.x = c.lowerBound.x - l;
	  b.aabb.lowerBound.y = c.lowerBound.y - d;
	  b.aabb.upperBound.x = c.upperBound.x + l;
	  b.aabb.upperBound.y = c.upperBound.y + d;
	  this.InsertLeaf(b);
	  return !0;
	};
	M.prototype.Rebalance = function (b) {
	  void 0 === b && (b = 0);
	  if (null != this.m_root) for (var c = 0; c < b; c++) {
		for (var d = this.m_root, l = 0; !1 == d.IsLeaf();) d = this.m_path >> l & 1 ? d.child2 : d.child1, l = l + 1 & 31;
		++this.m_path;
		this.RemoveLeaf(d);
		this.InsertLeaf(d);
	  }
	};
	M.prototype.GetFatAABB = function (b) {
	  return b.aabb;
	};
	M.prototype.GetUserData = function (b) {
	  return b.userData;
	};
	M.prototype.Query = function (b, c) {
	  if (null != this.m_root) {
		var d = new Vector(),
		  l = 0;
		for (d[l++] = this.m_root; 0 < l;) {
		  var e = d[--l];
		  if (e.aabb.TestOverlap(c)) if (e.IsLeaf()) {
			if (!b(e)) break;
		  } else d[l++] = e.child1, d[l++] = e.child2;
		}
	  }
	};
	M.prototype.RayCast = function (b, c) {
	  if (null != this.m_root) {
		var d = c.p1,
		  l = c.p2,
		  e = f.SubtractVV(d, l);
		e.Normalize();
		var e = f.CrossFV(1, e),
		  p = f.AbsV(e),
		  j = c.maxFraction,
		  t = new g(),
		  m = 0,
		  z = 0,
		  m = d.x + j * (l.x - d.x),
		  z = d.y + j * (l.y - d.y);
		t.lowerBound.x = Math.min(d.x, m);
		t.lowerBound.y = Math.min(d.y, z);
		t.upperBound.x = Math.max(d.x, m);
		t.upperBound.y = Math.max(d.y, z);
		var E = new Vector(),
		  L = 0;
		for (E[L++] = this.m_root; 0 < L;) if (j = E[--L], !1 != j.aabb.TestOverlap(t) && (m = j.aabb.GetCenter(), z = j.aabb.GetExtents(), !(0 < Math.abs(e.x * (d.x - m.x) + e.y * (d.y - m.y)) - p.x * z.x - p.y * z.y))) if (j.IsLeaf()) {
		  m = new R();
		  m.p1 = c.p1;
		  m.p2 = c.p2;
		  m.maxFraction = c.maxFraction;
		  j = b(m, j);
		  if (0 == j) break;
		  0 < j && (m = d.x + j * (l.x - d.x), z = d.y + j * (l.y - d.y), t.lowerBound.x = Math.min(d.x, m), t.lowerBound.y = Math.min(d.y, z), t.upperBound.x = Math.max(d.x, m), t.upperBound.y = Math.max(d.y, z));
		} else E[L++] = j.child1, E[L++] = j.child2;
	  }
	};
	M.prototype.AllocateNode = function () {
	  if (this.m_freeList) {
		var b = this.m_freeList;
		this.m_freeList = b.parent;
		b.parent = null;
		b.child1 = null;
		b.child2 = null;
		return b;
	  }
	  return new P();
	};
	M.prototype.FreeNode = function (b) {
	  b.parent = this.m_freeList;
	  this.m_freeList = b;
	};
	M.prototype.InsertLeaf = function (b) {
	  ++this.m_insertionCount;
	  if (null == this.m_root) this.m_root = b, this.m_root.parent = null;else {
		var c = b.aabb.GetCenter(),
		  d = this.m_root;
		if (!1 == d.IsLeaf()) {
		  do var l = d.child1,
			d = d.child2,
			d = Math.abs((l.aabb.lowerBound.x + l.aabb.upperBound.x) / 2 - c.x) + Math.abs((l.aabb.lowerBound.y + l.aabb.upperBound.y) / 2 - c.y) < Math.abs((d.aabb.lowerBound.x + d.aabb.upperBound.x) / 2 - c.x) + Math.abs((d.aabb.lowerBound.y + d.aabb.upperBound.y) / 2 - c.y) ? l : d; while (!1 == d.IsLeaf());
		}
		c = d.parent;
		l = this.AllocateNode();
		l.parent = c;
		l.userData = null;
		l.aabb.Combine(b.aabb, d.aabb);
		if (c) {
		  d.parent.child1 == d ? c.child1 = l : c.child2 = l;
		  l.child1 = d;
		  l.child2 = b;
		  d.parent = l;
		  b.parent = l;
		  do {
			if (c.aabb.Contains(l.aabb)) break;
			c.aabb.Combine(c.child1.aabb, c.child2.aabb);
			l = c;
			c = c.parent;
		  } while (c);
		} else l.child1 = d, l.child2 = b, d.parent = l, this.m_root = b.parent = l;
	  }
	};
	M.prototype.RemoveLeaf = function (b) {
	  if (b == this.m_root) this.m_root = null;else {
		var c = b.parent,
		  d = c.parent;
		b = c.child1 == b ? c.child2 : c.child1;
		if (d) {
		  d.child1 == c ? d.child1 = b : d.child2 = b;
		  b.parent = d;
		  for (this.FreeNode(c); d;) {
			c = d.aabb;
			d.aabb = g.Combine(d.child1.aabb, d.child2.aabb);
			if (c.Contains(d.aabb)) break;
			d = d.parent;
		  }
		} else this.m_root = b, b.parent = null, this.FreeNode(c);
	  }
	};
	N.b2DynamicTreeBroadPhase = function () {
	  this.m_tree = new M();
	  this.m_moveBuffer = new Vector();
	  this.m_pairBuffer = new Vector();
	  this.m_pairCount = 0;
	};
	N.prototype.CreateProxy = function (b, c) {
	  var d = this.m_tree.CreateProxy(b, c);
	  ++this.m_proxyCount;
	  this.BufferMove(d);
	  return d;
	};
	N.prototype.DestroyProxy = function (b) {
	  this.UnBufferMove(b);
	  --this.m_proxyCount;
	  this.m_tree.DestroyProxy(b);
	};
	N.prototype.MoveProxy = function (b, c, d) {
	  this.m_tree.MoveProxy(b, c, d) && this.BufferMove(b);
	};
	N.prototype.TestOverlap = function (b, c) {
	  var d = this.m_tree.GetFatAABB(b),
		l = this.m_tree.GetFatAABB(c);
	  return d.TestOverlap(l);
	};
	N.prototype.GetUserData = function (b) {
	  return this.m_tree.GetUserData(b);
	};
	N.prototype.GetFatAABB = function (b) {
	  return this.m_tree.GetFatAABB(b);
	};
	N.prototype.GetProxyCount = function () {
	  return this.m_proxyCount;
	};
	N.prototype.UpdatePairs = function (b) {
	  for (var c = this, d = c.m_pairCount = 0, l, d = 0; d < c.m_moveBuffer.length; ++d) {
		l = c.m_moveBuffer[d];
		var e = c.m_tree.GetFatAABB(l);
		c.m_tree.Query(function (b) {
		  if (b == l) return !0;
		  c.m_pairCount == c.m_pairBuffer.length && (c.m_pairBuffer[c.m_pairCount] = new S());
		  var d = c.m_pairBuffer[c.m_pairCount];
		  d.proxyA = b < l ? b : l;
		  d.proxyB = b >= l ? b : l;
		  ++c.m_pairCount;
		  return !0;
		}, e);
	  }
	  for (d = c.m_moveBuffer.length = 0; d < c.m_pairCount;) {
		var e = c.m_pairBuffer[d],
		  f = c.m_tree.GetUserData(e.proxyA),
		  g = c.m_tree.GetUserData(e.proxyB);
		b(f, g);
		for (++d; d < c.m_pairCount;) {
		  f = c.m_pairBuffer[d];
		  if (f.proxyA != e.proxyA || f.proxyB != e.proxyB) break;
		  ++d;
		}
	  }
	};
	N.prototype.Query = function (b, c) {
	  this.m_tree.Query(b, c);
	};
	N.prototype.RayCast = function (b, c) {
	  this.m_tree.RayCast(b, c);
	};
	N.prototype.Validate = function () {};
	N.prototype.Rebalance = function (b) {
	  void 0 === b && (b = 0);
	  this.m_tree.Rebalance(b);
	};
	N.prototype.BufferMove = function (b) {
	  this.m_moveBuffer[this.m_moveBuffer.length] = b;
	};
	N.prototype.UnBufferMove = function (b) {
	  this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)), 1);
	};
	N.prototype.ComparePairs = function () {
	  return 0;
	};
	N.__implements = {};
	N.__implements[L] = !0;
	P.b2DynamicTreeNode = function () {
	  this.aabb = new g();
	};
	P.prototype.IsLeaf = function () {
	  return null == this.child1;
	};
	S.b2DynamicTreePair = function () {};
	K.b2Manifold = function () {
	  this.m_pointCount = 0;
	};
	K.prototype.b2Manifold = function () {
	  this.m_points = new Vector(e.b2_maxManifoldPoints);
	  for (var b = 0; b < e.b2_maxManifoldPoints; b++) this.m_points[b] = new ha();
	  this.m_localPlaneNormal = new m();
	  this.m_localPoint = new m();
	};
	K.prototype.Reset = function () {
	  for (var b = 0; b < e.b2_maxManifoldPoints; b++) (this.m_points[b] instanceof ha ? this.m_points[b] : null).Reset();
	  this.m_localPlaneNormal.SetZero();
	  this.m_localPoint.SetZero();
	  this.m_pointCount = this.m_type = 0;
	};
	K.prototype.Set = function (b) {
	  this.m_pointCount = b.m_pointCount;
	  for (var c = 0; c < e.b2_maxManifoldPoints; c++) (this.m_points[c] instanceof ha ? this.m_points[c] : null).Set(b.m_points[c]);
	  this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
	  this.m_localPoint.SetV(b.m_localPoint);
	  this.m_type = b.m_type;
	};
	K.prototype.Copy = function () {
	  var b = new K();
	  b.Set(this);
	  return b;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.b2Manifold.e_circles = 1;
	  Box2D.Collision.b2Manifold.e_faceA = 2;
	  Box2D.Collision.b2Manifold.e_faceB = 4;
	});
	ha.b2ManifoldPoint = function () {
	  this.m_localPoint = new m();
	  this.m_id = new C();
	};
	ha.prototype.b2ManifoldPoint = function () {
	  this.Reset();
	};
	ha.prototype.Reset = function () {
	  this.m_localPoint.SetZero();
	  this.m_tangentImpulse = this.m_normalImpulse = 0;
	  this.m_id.key = 0;
	};
	ha.prototype.Set = function (b) {
	  this.m_localPoint.SetV(b.m_localPoint);
	  this.m_normalImpulse = b.m_normalImpulse;
	  this.m_tangentImpulse = b.m_tangentImpulse;
	  this.m_id.Set(b.m_id);
	};
	Q.b2Point = function () {
	  this.p = new m();
	};
	Q.prototype.Support = function () {
	  return this.p;
	};
	Q.prototype.GetFirstVertex = function () {
	  return this.p;
	};
	R.b2RayCastInput = function () {
	  this.p1 = new m();
	  this.p2 = new m();
	};
	R.prototype.b2RayCastInput = function (b, c, d) {
	  void 0 === b && (b = null);
	  void 0 === c && (c = null);
	  void 0 === d && (d = 1);
	  b && this.p1.SetV(b);
	  c && this.p2.SetV(c);
	  this.maxFraction = d;
	};
	ca.b2RayCastOutput = function () {
	  this.normal = new m();
	};
	W.b2Segment = function () {
	  this.p1 = new m();
	  this.p2 = new m();
	};
	W.prototype.TestSegment = function (b, c, d, l) {
	  void 0 === l && (l = 0);
	  var e = d.p1,
		f = d.p2.x - e.x,
		g = d.p2.y - e.y;
	  d = this.p2.y - this.p1.y;
	  var p = -(this.p2.x - this.p1.x),
		j = 100 * Number.MIN_VALUE,
		t = -(f * d + g * p);
	  if (t > j) {
		var m = e.x - this.p1.x,
		  z = e.y - this.p1.y,
		  e = m * d + z * p;
		if (0 <= e && e <= l * t && (l = -f * z + g * m, -j * t <= l && l <= t * (1 + j))) return e /= t, l = Math.sqrt(d * d + p * p), b[0] = e, c.Set(d / l, p / l), !0;
	  }
	  return !1;
	};
	W.prototype.Extend = function (b) {
	  this.ExtendForward(b);
	  this.ExtendBackward(b);
	};
	W.prototype.ExtendForward = function (b) {
	  var c = this.p2.x - this.p1.x,
		d = this.p2.y - this.p1.y;
	  b = Math.min(0 < c ? (b.upperBound.x - this.p1.x) / c : 0 > c ? (b.lowerBound.x - this.p1.x) / c : Number.POSITIVE_INFINITY, 0 < d ? (b.upperBound.y - this.p1.y) / d : 0 > d ? (b.lowerBound.y - this.p1.y) / d : Number.POSITIVE_INFINITY);
	  this.p2.x = this.p1.x + c * b;
	  this.p2.y = this.p1.y + d * b;
	};
	W.prototype.ExtendBackward = function (b) {
	  var c = -this.p2.x + this.p1.x,
		d = -this.p2.y + this.p1.y;
	  b = Math.min(0 < c ? (b.upperBound.x - this.p2.x) / c : 0 > c ? (b.lowerBound.x - this.p2.x) / c : Number.POSITIVE_INFINITY, 0 < d ? (b.upperBound.y - this.p2.y) / d : 0 > d ? (b.lowerBound.y - this.p2.y) / d : Number.POSITIVE_INFINITY);
	  this.p1.x = this.p2.x + c * b;
	  this.p1.y = this.p2.y + d * b;
	};
	t.b2SeparationFunction = function () {
	  this.m_localPoint = new m();
	  this.m_axis = new m();
	};
	t.prototype.Initialize = function (b, c, d, l, g) {
	  this.m_proxyA = c;
	  this.m_proxyB = l;
	  var p = parseInt(b.count);
	  e.b2Assert(0 < p && 3 > p);
	  var j,
		z,
		E,
		L,
		u = 0,
		I = 0;
	  1 == p ? (this.m_type = t.e_points, j = this.m_proxyA.GetVertex(b.indexA[0]), z = this.m_proxyB.GetVertex(b.indexB[0]), p = j, b = d.R, c = d.position.x + (b.col1.x * p.x + b.col2.x * p.y), l = d.position.y + (b.col1.y * p.x + b.col2.y * p.y), p = z, b = g.R, E = g.position.x + (b.col1.x * p.x + b.col2.x * p.y), L = g.position.y + (b.col1.y * p.x + b.col2.y * p.y), this.m_axis.x = E - c, this.m_axis.y = L - l, this.m_axis.Normalize()) : (b.indexB[0] == b.indexB[1] ? (this.m_type = t.e_faceA, c = this.m_proxyA.GetVertex(b.indexA[0]), l = this.m_proxyA.GetVertex(b.indexA[1]), z = this.m_proxyB.GetVertex(b.indexB[0]), this.m_localPoint.x = 0.5 * (c.x + l.x), this.m_localPoint.y = 0.5 * (c.y + l.y), this.m_axis = f.CrossVF(f.SubtractVV(l, c), 1), this.m_axis.Normalize(), p = this.m_axis, b = d.R, u = b.col1.x * p.x + b.col2.x * p.y, I = b.col1.y * p.x + b.col2.y * p.y, p = this.m_localPoint, b = d.R, c = d.position.x + (b.col1.x * p.x + b.col2.x * p.y), l = d.position.y + (b.col1.y * p.x + b.col2.y * p.y), p = z, b = g.R, E = g.position.x + (b.col1.x * p.x + b.col2.x * p.y), L = g.position.y + (b.col1.y * p.x + b.col2.y * p.y), u = (E - c) * u + (L - l) * I) : b.indexA[0] == b.indexA[0] ? (this.m_type = t.e_faceB, E = this.m_proxyB.GetVertex(b.indexB[0]), L = this.m_proxyB.GetVertex(b.indexB[1]), j = this.m_proxyA.GetVertex(b.indexA[0]), this.m_localPoint.x = 0.5 * (E.x + L.x), this.m_localPoint.y = 0.5 * (E.y + L.y), this.m_axis = f.CrossVF(f.SubtractVV(L, E), 1), this.m_axis.Normalize(), p = this.m_axis, b = g.R, u = b.col1.x * p.x + b.col2.x * p.y, I = b.col1.y * p.x + b.col2.y * p.y, p = this.m_localPoint, b = g.R, E = g.position.x + (b.col1.x * p.x + b.col2.x * p.y), L = g.position.y + (b.col1.y * p.x + b.col2.y * p.y), p = j, b = d.R, c = d.position.x + (b.col1.x * p.x + b.col2.x * p.y), l = d.position.y + (b.col1.y * p.x + b.col2.y * p.y), u = (c - E) * u + (l - L) * I) : (c = this.m_proxyA.GetVertex(b.indexA[0]), l = this.m_proxyA.GetVertex(b.indexA[1]), E = this.m_proxyB.GetVertex(b.indexB[0]), L = this.m_proxyB.GetVertex(b.indexB[1]), f.MulX(d, j), j = f.MulMV(d.R, f.SubtractVV(l, c)), f.MulX(g, z), u = f.MulMV(g.R, f.SubtractVV(L, E)), g = j.x * j.x + j.y * j.y, z = u.x * u.x + u.y * u.y, b = f.SubtractVV(u, j), d = j.x * b.x + j.y * b.y, b = u.x * b.x + u.y * b.y, j = j.x * u.x + j.y * u.y, I = g * z - j * j, u = 0, 0 != I && (u = f.Clamp((j * b - d * z) / I, 0, 1)), 0 > (j * u + b) / z && (u = f.Clamp((j - d) / g, 0, 1)), j = new m(), j.x = c.x + u * (l.x - c.x), j.y = c.y + u * (l.y - c.y), z = new m(), z.x = E.x + u * (L.x - E.x), z.y = E.y + u * (L.y - E.y), 0 == u || 1 == u ? (this.m_type = t.e_faceB, this.m_axis = f.CrossVF(f.SubtractVV(L, E), 1), this.m_axis.Normalize(), this.m_localPoint = z) : (this.m_type = t.e_faceA, this.m_axis = f.CrossVF(f.SubtractVV(l, c), 1), this.m_localPoint = j)), 0 > u && this.m_axis.NegativeSelf());
	};
	t.prototype.Evaluate = function (b, c) {
	  var d,
		l,
		g = 0;
	  switch (this.m_type) {
		case t.e_points:
		  return d = f.MulTMV(b.R, this.m_axis), l = f.MulTMV(c.R, this.m_axis.GetNegative()), d = this.m_proxyA.GetSupportVertex(d), l = this.m_proxyB.GetSupportVertex(l), d = f.MulX(b, d), l = f.MulX(c, l), (l.x - d.x) * this.m_axis.x + (l.y - d.y) * this.m_axis.y;
		case t.e_faceA:
		  return g = f.MulMV(b.R, this.m_axis), d = f.MulX(b, this.m_localPoint), l = f.MulTMV(c.R, g.GetNegative()), l = this.m_proxyB.GetSupportVertex(l), l = f.MulX(c, l), (l.x - d.x) * g.x + (l.y - d.y) * g.y;
		case t.e_faceB:
		  return g = f.MulMV(c.R, this.m_axis), l = f.MulX(c, this.m_localPoint), d = f.MulTMV(b.R, g.GetNegative()), d = this.m_proxyA.GetSupportVertex(d), d = f.MulX(b, d), (d.x - l.x) * g.x + (d.y - l.y) * g.y;
		default:
		  return e.b2Assert(!1), 0;
	  }
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.b2SeparationFunction.e_points = 1;
	  Box2D.Collision.b2SeparationFunction.e_faceA = 2;
	  Box2D.Collision.b2SeparationFunction.e_faceB = 4;
	});
	z.b2Simplex = function () {
	  this.m_v1 = new E();
	  this.m_v2 = new E();
	  this.m_v3 = new E();
	  this.m_vertices = new Vector(3);
	};
	z.prototype.b2Simplex = function () {
	  this.m_vertices[0] = this.m_v1;
	  this.m_vertices[1] = this.m_v2;
	  this.m_vertices[2] = this.m_v3;
	};
	z.prototype.ReadCache = function (b, c, d, l, g) {
	  e.b2Assert(0 <= b.count && 3 >= b.count);
	  var p, j;
	  this.m_count = b.count;
	  for (var t = this.m_vertices, m = 0; m < this.m_count; m++) {
		var z = t[m];
		z.indexA = b.indexA[m];
		z.indexB = b.indexB[m];
		p = c.GetVertex(z.indexA);
		j = l.GetVertex(z.indexB);
		z.wA = f.MulX(d, p);
		z.wB = f.MulX(g, j);
		z.w = f.SubtractVV(z.wB, z.wA);
		z.a = 0;
	  }
	  if (1 < this.m_count && (b = b.metric, p = this.GetMetric(), p < 0.5 * b || 2 * b < p || p < Number.MIN_VALUE)) this.m_count = 0;
	  0 == this.m_count && (z = t[0], z.indexA = 0, z.indexB = 0, p = c.GetVertex(0), j = l.GetVertex(0), z.wA = f.MulX(d, p), z.wB = f.MulX(g, j), z.w = f.SubtractVV(z.wB, z.wA), this.m_count = 1);
	};
	z.prototype.WriteCache = function (b) {
	  b.metric = this.GetMetric();
	  b.count = Box2D.parseUInt(this.m_count);
	  for (var c = this.m_vertices, d = 0; d < this.m_count; d++) b.indexA[d] = Box2D.parseUInt(c[d].indexA), b.indexB[d] = Box2D.parseUInt(c[d].indexB);
	};
	z.prototype.GetSearchDirection = function () {
	  switch (this.m_count) {
		case 1:
		  return this.m_v1.w.GetNegative();
		case 2:
		  var b = f.SubtractVV(this.m_v2.w, this.m_v1.w);
		  return 0 < f.CrossVV(b, this.m_v1.w.GetNegative()) ? f.CrossFV(1, b) : f.CrossVF(b, 1);
		default:
		  return e.b2Assert(!1), new m();
	  }
	};
	z.prototype.GetClosestPoint = function () {
	  switch (this.m_count) {
		case 0:
		  return e.b2Assert(!1), new m();
		case 1:
		  return this.m_v1.w;
		case 2:
		  return new m(this.m_v1.a * this.m_v1.w.x + this.m_v2.a * this.m_v2.w.x, this.m_v1.a * this.m_v1.w.y + this.m_v2.a * this.m_v2.w.y);
		default:
		  return e.b2Assert(!1), new m();
	  }
	};
	z.prototype.GetWitnessPoints = function (b, c) {
	  switch (this.m_count) {
		case 0:
		  e.b2Assert(!1);
		  break;
		case 1:
		  b.SetV(this.m_v1.wA);
		  c.SetV(this.m_v1.wB);
		  break;
		case 2:
		  b.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x;
		  b.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y;
		  c.x = this.m_v1.a * this.m_v1.wB.x + this.m_v2.a * this.m_v2.wB.x;
		  c.y = this.m_v1.a * this.m_v1.wB.y + this.m_v2.a * this.m_v2.wB.y;
		  break;
		case 3:
		  c.x = b.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x + this.m_v3.a * this.m_v3.wA.x;
		  c.y = b.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y + this.m_v3.a * this.m_v3.wA.y;
		  break;
		default:
		  e.b2Assert(!1);
	  }
	};
	z.prototype.GetMetric = function () {
	  switch (this.m_count) {
		case 0:
		  return e.b2Assert(!1), 0;
		case 1:
		  return 0;
		case 2:
		  return f.SubtractVV(this.m_v1.w, this.m_v2.w).Length();
		case 3:
		  return f.CrossVV(f.SubtractVV(this.m_v2.w, this.m_v1.w), f.SubtractVV(this.m_v3.w, this.m_v1.w));
		default:
		  return e.b2Assert(!1), 0;
	  }
	};
	z.prototype.Solve2 = function () {
	  var b = this.m_v1.w,
		c = this.m_v2.w,
		d = f.SubtractVV(c, b),
		b = -(b.x * d.x + b.y * d.y);
	  0 >= b ? this.m_count = this.m_v1.a = 1 : (c = c.x * d.x + c.y * d.y, 0 >= c ? (this.m_count = this.m_v2.a = 1, this.m_v1.Set(this.m_v2)) : (d = 1 / (c + b), this.m_v1.a = c * d, this.m_v2.a = b * d, this.m_count = 2));
	};
	z.prototype.Solve3 = function () {
	  var b = this.m_v1.w,
		c = this.m_v2.w,
		d = this.m_v3.w,
		l = f.SubtractVV(c, b),
		e = f.Dot(b, l),
		g = f.Dot(c, l),
		e = -e,
		p = f.SubtractVV(d, b),
		j = f.Dot(b, p),
		t = f.Dot(d, p),
		j = -j,
		m = f.SubtractVV(d, c),
		z = f.Dot(c, m),
		m = f.Dot(d, m),
		z = -z,
		p = f.CrossVV(l, p),
		l = p * f.CrossVV(c, d),
		d = p * f.CrossVV(d, b),
		b = p * f.CrossVV(b, c);
	  0 >= e && 0 >= j ? this.m_count = this.m_v1.a = 1 : 0 < g && 0 < e && 0 >= b ? (t = 1 / (g + e), this.m_v1.a = g * t, this.m_v2.a = e * t, this.m_count = 2) : 0 < t && 0 < j && 0 >= d ? (g = 1 / (t + j), this.m_v1.a = t * g, this.m_v3.a = j * g, this.m_count = 2, this.m_v2.Set(this.m_v3)) : 0 >= g && 0 >= z ? (this.m_count = this.m_v2.a = 1, this.m_v1.Set(this.m_v2)) : 0 >= t && 0 >= m ? (this.m_count = this.m_v3.a = 1, this.m_v1.Set(this.m_v3)) : 0 < m && 0 < z && 0 >= l ? (g = 1 / (m + z), this.m_v2.a = m * g, this.m_v3.a = z * g, this.m_count = 2, this.m_v1.Set(this.m_v3)) : (g = 1 / (l + d + b), this.m_v1.a = l * g, this.m_v2.a = d * g, this.m_v3.a = b * g, this.m_count = 3);
	};
	I.b2SimplexCache = function () {
	  this.indexA = new Vector_a2j_Number(3);
	  this.indexB = new Vector_a2j_Number(3);
	};
	E.b2SimplexVertex = function () {};
	E.prototype.Set = function (b) {
	  this.wA.SetV(b.wA);
	  this.wB.SetV(b.wB);
	  this.w.SetV(b.w);
	  this.a = b.a;
	  this.indexA = b.indexA;
	  this.indexB = b.indexB;
	};
	J.b2TimeOfImpact = function () {};
	J.TimeOfImpact = function (b) {
	  ++J.b2_toiCalls;
	  var c = b.proxyA,
		d = b.proxyB,
		l = b.sweepA,
		g = b.sweepB;
	  e.b2Assert(l.t0 == g.t0);
	  e.b2Assert(1 - l.t0 > Number.MIN_VALUE);
	  var p = c.m_radius + d.m_radius;
	  b = b.tolerance;
	  var j = 0,
		t = 0,
		m = 0;
	  J.s_cache.count = 0;
	  for (J.s_distanceInput.useRadii = !1;;) {
		l.GetTransform(J.s_xfA, j);
		g.GetTransform(J.s_xfB, j);
		J.s_distanceInput.proxyA = c;
		J.s_distanceInput.proxyB = d;
		J.s_distanceInput.transformA = J.s_xfA;
		J.s_distanceInput.transformB = J.s_xfB;
		F.Distance(J.s_distanceOutput, J.s_cache, J.s_distanceInput);
		if (0 >= J.s_distanceOutput.distance) {
		  j = 1;
		  break;
		}
		J.s_fcn.Initialize(J.s_cache, c, J.s_xfA, d, J.s_xfB);
		var z = J.s_fcn.Evaluate(J.s_xfA, J.s_xfB);
		if (0 >= z) {
		  j = 1;
		  break;
		}
		0 == t && (m = z > p ? f.Max(p - b, 0.75 * p) : f.Max(z - b, 0.02 * p));
		if (z - m < 0.5 * b) {
		  if (0 == t) {
			j = 1;
			break;
		  }
		  break;
		}
		var E = j,
		  L = j,
		  u = 1;
		l.GetTransform(J.s_xfA, u);
		g.GetTransform(J.s_xfB, u);
		var I = J.s_fcn.Evaluate(J.s_xfA, J.s_xfB);
		if (I >= m) {
		  j = 1;
		  break;
		}
		for (var T = 0;;) {
		  var n = 0,
			n = T & 1 ? L + (m - z) * (u - L) / (I - z) : 0.5 * (L + u);
		  l.GetTransform(J.s_xfA, n);
		  g.GetTransform(J.s_xfB, n);
		  var ba = J.s_fcn.Evaluate(J.s_xfA, J.s_xfB);
		  if (f.Abs(ba - m) < 0.025 * b) {
			E = n;
			break;
		  }
		  ba > m ? (L = n, z = ba) : (u = n, I = ba);
		  ++T;
		  ++J.b2_toiRootIters;
		  if (50 == T) break;
		}
		J.b2_toiMaxRootIters = f.Max(J.b2_toiMaxRootIters, T);
		if (E < (1 + 100 * Number.MIN_VALUE) * j) break;
		j = E;
		t++;
		++J.b2_toiIters;
		if (1E3 == t) break;
	  }
	  J.b2_toiMaxIters = f.Max(J.b2_toiMaxIters, t);
	  return j;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.b2TimeOfImpact.b2_toiCalls = 0;
	  Box2D.Collision.b2TimeOfImpact.b2_toiIters = 0;
	  Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters = 0;
	  Box2D.Collision.b2TimeOfImpact.b2_toiRootIters = 0;
	  Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters = 0;
	  Box2D.Collision.b2TimeOfImpact.s_cache = new I();
	  Box2D.Collision.b2TimeOfImpact.s_distanceInput = new G();
	  Box2D.Collision.b2TimeOfImpact.s_xfA = new n();
	  Box2D.Collision.b2TimeOfImpact.s_xfB = new n();
	  Box2D.Collision.b2TimeOfImpact.s_fcn = new t();
	  Box2D.Collision.b2TimeOfImpact.s_distanceOutput = new u();
	});
	ba.b2TOIInput = function () {
	  this.proxyA = new H();
	  this.proxyB = new H();
	  this.sweepA = new j();
	  this.sweepB = new j();
	};
	T.b2WorldManifold = function () {
	  this.m_normal = new m();
	};
	T.prototype.b2WorldManifold = function () {
	  this.m_points = new Vector(e.b2_maxManifoldPoints);
	  for (var b = 0; b < e.b2_maxManifoldPoints; b++) this.m_points[b] = new m();
	};
	T.prototype.Initialize = function (b, c, d, l, e) {
	  void 0 === d && (d = 0);
	  void 0 === e && (e = 0);
	  if (0 != b.m_pointCount) {
		var f = 0,
		  g,
		  p,
		  j = 0,
		  t = 0,
		  m = 0,
		  z = 0,
		  E = 0;
		switch (b.m_type) {
		  case K.e_circles:
			p = c.R;
			g = b.m_localPoint;
			f = c.position.x + p.col1.x * g.x + p.col2.x * g.y;
			c = c.position.y + p.col1.y * g.x + p.col2.y * g.y;
			p = l.R;
			g = b.m_points[0].m_localPoint;
			b = l.position.x + p.col1.x * g.x + p.col2.x * g.y;
			l = l.position.y + p.col1.y * g.x + p.col2.y * g.y;
			g = b - f;
			p = l - c;
			j = g * g + p * p;
			j > Number.MIN_VALUE * Number.MIN_VALUE ? (j = Math.sqrt(j), this.m_normal.x = g / j, this.m_normal.y = p / j) : (this.m_normal.x = 1, this.m_normal.y = 0);
			g = c + d * this.m_normal.y;
			l -= e * this.m_normal.y;
			this.m_points[0].x = 0.5 * (f + d * this.m_normal.x + (b - e * this.m_normal.x));
			this.m_points[0].y = 0.5 * (g + l);
			break;
		  case K.e_faceA:
			p = c.R;
			g = b.m_localPlaneNormal;
			j = p.col1.x * g.x + p.col2.x * g.y;
			t = p.col1.y * g.x + p.col2.y * g.y;
			p = c.R;
			g = b.m_localPoint;
			m = c.position.x + p.col1.x * g.x + p.col2.x * g.y;
			z = c.position.y + p.col1.y * g.x + p.col2.y * g.y;
			this.m_normal.x = j;
			this.m_normal.y = t;
			for (f = 0; f < b.m_pointCount; f++) p = l.R, g = b.m_points[f].m_localPoint, E = l.position.x + p.col1.x * g.x + p.col2.x * g.y, g = l.position.y + p.col1.y * g.x + p.col2.y * g.y, this.m_points[f].x = E + 0.5 * (d - (E - m) * j - (g - z) * t - e) * j, this.m_points[f].y = g + 0.5 * (d - (E - m) * j - (g - z) * t - e) * t;
			break;
		  case K.e_faceB:
			p = l.R;
			g = b.m_localPlaneNormal;
			j = p.col1.x * g.x + p.col2.x * g.y;
			t = p.col1.y * g.x + p.col2.y * g.y;
			p = l.R;
			g = b.m_localPoint;
			m = l.position.x + p.col1.x * g.x + p.col2.x * g.y;
			z = l.position.y + p.col1.y * g.x + p.col2.y * g.y;
			this.m_normal.x = -j;
			this.m_normal.y = -t;
			for (f = 0; f < b.m_pointCount; f++) p = c.R, g = b.m_points[f].m_localPoint, E = c.position.x + p.col1.x * g.x + p.col2.x * g.y, g = c.position.y + p.col1.y * g.x + p.col2.y * g.y, this.m_points[f].x = E + 0.5 * (e - (E - m) * j - (g - z) * t - d) * j, this.m_points[f].y = g + 0.5 * (e - (E - m) * j - (g - z) * t - d) * t;
		}
	  }
	};
	l.ClipVertex = function () {
	  this.v = new m();
	  this.id = new C();
	};
	l.prototype.Set = function (b) {
	  this.v.SetV(b.v);
	  this.id.Set(b.id);
	};
	p.Features = function () {};
	Object.defineProperty(p.prototype, "referenceEdge", {
	  enumerable: !1,
	  configurable: !0,
	  get: function () {
		return this._referenceEdge;
	  }
	});
	Object.defineProperty(p.prototype, "referenceEdge", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._referenceEdge = b;
		this._m_id._key = this._m_id._key & 4294967040 | this._referenceEdge & 255;
	  }
	});
	Object.defineProperty(p.prototype, "incidentEdge", {
	  enumerable: !1,
	  configurable: !0,
	  get: function () {
		return this._incidentEdge;
	  }
	});
	Object.defineProperty(p.prototype, "incidentEdge", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._incidentEdge = b;
		this._m_id._key = this._m_id._key & 4294902015 | this._incidentEdge << 8 & 65280;
	  }
	});
	Object.defineProperty(p.prototype, "incidentVertex", {
	  enumerable: !1,
	  configurable: !0,
	  get: function () {
		return this._incidentVertex;
	  }
	});
	Object.defineProperty(p.prototype, "incidentVertex", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._incidentVertex = b;
		this._m_id._key = this._m_id._key & 4278255615 | this._incidentVertex << 16 & 16711680;
	  }
	});
	Object.defineProperty(p.prototype, "flip", {
	  enumerable: !1,
	  configurable: !0,
	  get: function () {
		return this._flip;
	  }
	});
	Object.defineProperty(p.prototype, "flip", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._flip = b;
		this._m_id._key = this._m_id._key & 16777215 | this._flip << 24 & 4278190080;
	  }
	});
  })();
  (function () {
	var b = Box2D.Common.b2Settings,
	  c = Box2D.Collision.Shapes.b2CircleShape,
	  d = Box2D.Collision.Shapes.b2EdgeChainDef,
	  e = Box2D.Collision.Shapes.b2EdgeShape,
	  f = Box2D.Collision.Shapes.b2MassData,
	  j = Box2D.Collision.Shapes.b2PolygonShape,
	  n = Box2D.Collision.Shapes.b2Shape,
	  m = Box2D.Common.Math.b2Mat22,
	  g = Box2D.Common.Math.b2Math,
	  s = Box2D.Common.Math.b2Transform,
	  A = Box2D.Common.Math.b2Vec2,
	  B = Box2D.Collision.b2Distance,
	  C = Box2D.Collision.b2DistanceInput,
	  D = Box2D.Collision.b2DistanceOutput,
	  F = Box2D.Collision.b2DistanceProxy,
	  G = Box2D.Collision.b2SimplexCache;
	Box2D.inherit(c, Box2D.Collision.Shapes.b2Shape);
	c.prototype.__super = Box2D.Collision.Shapes.b2Shape.prototype;
	c.b2CircleShape = function () {
	  Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
	  this.m_p = new A();
	};
	c.prototype.Copy = function () {
	  var b = new c();
	  b.Set(this);
	  return b;
	};
	c.prototype.Set = function (b) {
	  this.__super.Set.call(this, b);
	  Box2D.is(b, c) && this.m_p.SetV((b instanceof c ? b : null).m_p);
	};
	c.prototype.TestPoint = function (b, c) {
	  var d = b.R,
		e = b.position.x + (d.col1.x * this.m_p.x + d.col2.x * this.m_p.y),
		d = b.position.y + (d.col1.y * this.m_p.x + d.col2.y * this.m_p.y),
		e = c.x - e,
		d = c.y - d;
	  return e * e + d * d <= this.m_radius * this.m_radius;
	};
	c.prototype.RayCast = function (b, c, d) {
	  var e = d.R,
		g = c.p1.x - (d.position.x + (e.col1.x * this.m_p.x + e.col2.x * this.m_p.y));
	  d = c.p1.y - (d.position.y + (e.col1.y * this.m_p.x + e.col2.y * this.m_p.y));
	  var e = c.p2.x - c.p1.x,
		f = c.p2.y - c.p1.y,
		j = g * e + d * f,
		m = e * e + f * f,
		n = j * j - m * (g * g + d * d - this.m_radius * this.m_radius);
	  if (0 > n || m < Number.MIN_VALUE) return !1;
	  j = -(j + Math.sqrt(n));
	  return 0 <= j && j <= c.maxFraction * m ? (j /= m, b.fraction = j, b.normal.x = g + j * e, b.normal.y = d + j * f, b.normal.Normalize(), !0) : !1;
	};
	c.prototype.ComputeAABB = function (b, c) {
	  var d = c.R,
		e = c.position.x + (d.col1.x * this.m_p.x + d.col2.x * this.m_p.y),
		d = c.position.y + (d.col1.y * this.m_p.x + d.col2.y * this.m_p.y);
	  b.lowerBound.Set(e - this.m_radius, d - this.m_radius);
	  b.upperBound.Set(e + this.m_radius, d + this.m_radius);
	};
	c.prototype.ComputeMass = function (c, d) {
	  void 0 === d && (d = 0);
	  c.mass = d * b.b2_pi * this.m_radius * this.m_radius;
	  c.center.SetV(this.m_p);
	  c.I = c.mass * (0.5 * this.m_radius * this.m_radius + (this.m_p.x * this.m_p.x + this.m_p.y * this.m_p.y));
	};
	c.prototype.ComputeSubmergedArea = function (b, c, d, e) {
	  void 0 === c && (c = 0);
	  d = g.MulX(d, this.m_p);
	  var f = -(g.Dot(b, d) - c);
	  if (f < -this.m_radius + Number.MIN_VALUE) return 0;
	  if (f > this.m_radius) return e.SetV(d), Math.PI * this.m_radius * this.m_radius;
	  c = this.m_radius * this.m_radius;
	  var j = f * f,
		f = c * (Math.asin(f / this.m_radius) + Math.PI / 2) + f * Math.sqrt(c - j);
	  c = -2 / 3 * Math.pow(c - j, 1.5) / f;
	  e.x = d.x + b.x * c;
	  e.y = d.y + b.y * c;
	  return f;
	};
	c.prototype.GetLocalPosition = function () {
	  return this.m_p;
	};
	c.prototype.SetLocalPosition = function (b) {
	  this.m_p.SetV(b);
	};
	c.prototype.GetRadius = function () {
	  return this.m_radius;
	};
	c.prototype.SetRadius = function (b) {
	  void 0 === b && (b = 0);
	  this.m_radius = b;
	};
	c.prototype.b2CircleShape = function (b) {
	  void 0 === b && (b = 0);
	  this.__super.b2Shape.call(this);
	  this.m_type = n.e_circleShape;
	  this.m_radius = b;
	};
	d.b2EdgeChainDef = function () {};
	d.prototype.b2EdgeChainDef = function () {
	  this.vertexCount = 0;
	  this.isALoop = !0;
	  this.vertices = [];
	};
	Box2D.inherit(e, Box2D.Collision.Shapes.b2Shape);
	e.prototype.__super = Box2D.Collision.Shapes.b2Shape.prototype;
	e.b2EdgeShape = function () {
	  Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
	  this.s_supportVec = new A();
	  this.m_v1 = new A();
	  this.m_v2 = new A();
	  this.m_coreV1 = new A();
	  this.m_coreV2 = new A();
	  this.m_normal = new A();
	  this.m_direction = new A();
	  this.m_cornerDir1 = new A();
	  this.m_cornerDir2 = new A();
	};
	e.prototype.TestPoint = function () {
	  return !1;
	};
	e.prototype.RayCast = function (b, c, d) {
	  var e,
		g = c.p2.x - c.p1.x,
		f = c.p2.y - c.p1.y;
	  e = d.R;
	  var j = d.position.x + (e.col1.x * this.m_v1.x + e.col2.x * this.m_v1.y),
		m = d.position.y + (e.col1.y * this.m_v1.x + e.col2.y * this.m_v1.y),
		n = d.position.y + (e.col1.y * this.m_v2.x + e.col2.y * this.m_v2.y) - m;
	  d = -(d.position.x + (e.col1.x * this.m_v2.x + e.col2.x * this.m_v2.y) - j);
	  e = 100 * Number.MIN_VALUE;
	  var s = -(g * n + f * d);
	  if (s > e) {
		var j = c.p1.x - j,
		  B = c.p1.y - m,
		  m = j * n + B * d;
		if (0 <= m && m <= c.maxFraction * s && (c = -g * B + f * j, -e * s <= c && c <= s * (1 + e))) return b.fraction = m / s, c = Math.sqrt(n * n + d * d), b.normal.x = n / c, b.normal.y = d / c, !0;
	  }
	  return !1;
	};
	e.prototype.ComputeAABB = function (b, c) {
	  var d = c.R,
		e = c.position.x + (d.col1.x * this.m_v1.x + d.col2.x * this.m_v1.y),
		g = c.position.y + (d.col1.y * this.m_v1.x + d.col2.y * this.m_v1.y),
		f = c.position.x + (d.col1.x * this.m_v2.x + d.col2.x * this.m_v2.y),
		d = c.position.y + (d.col1.y * this.m_v2.x + d.col2.y * this.m_v2.y);
	  e < f ? (b.lowerBound.x = e, b.upperBound.x = f) : (b.lowerBound.x = f, b.upperBound.x = e);
	  g < d ? (b.lowerBound.y = g, b.upperBound.y = d) : (b.lowerBound.y = d, b.upperBound.y = g);
	};
	e.prototype.ComputeMass = function (b) {
	  b.mass = 0;
	  b.center.SetV(this.m_v1);
	  b.I = 0;
	};
	e.prototype.ComputeSubmergedArea = function (b, c, d, e) {
	  void 0 === c && (c = 0);
	  var f = new A(b.x * c, b.y * c),
		j = g.MulX(d, this.m_v1);
	  d = g.MulX(d, this.m_v2);
	  var m = g.Dot(b, j) - c;
	  b = g.Dot(b, d) - c;
	  if (0 < m) {
		if (0 < b) return 0;
		j.x = -b / (m - b) * j.x + m / (m - b) * d.x;
		j.y = -b / (m - b) * j.y + m / (m - b) * d.y;
	  } else 0 < b && (d.x = -b / (m - b) * j.x + m / (m - b) * d.x, d.y = -b / (m - b) * j.y + m / (m - b) * d.y);
	  e.x = (f.x + j.x + d.x) / 3;
	  e.y = (f.y + j.y + d.y) / 3;
	  return 0.5 * ((j.x - f.x) * (d.y - f.y) - (j.y - f.y) * (d.x - f.x));
	};
	e.prototype.GetLength = function () {
	  return this.m_length;
	};
	e.prototype.GetVertex1 = function () {
	  return this.m_v1;
	};
	e.prototype.GetVertex2 = function () {
	  return this.m_v2;
	};
	e.prototype.GetCoreVertex1 = function () {
	  return this.m_coreV1;
	};
	e.prototype.GetCoreVertex2 = function () {
	  return this.m_coreV2;
	};
	e.prototype.GetNormalVector = function () {
	  return this.m_normal;
	};
	e.prototype.GetDirectionVector = function () {
	  return this.m_direction;
	};
	e.prototype.GetCorner1Vector = function () {
	  return this.m_cornerDir1;
	};
	e.prototype.GetCorner2Vector = function () {
	  return this.m_cornerDir2;
	};
	e.prototype.Corner1IsConvex = function () {
	  return this.m_cornerConvex1;
	};
	e.prototype.Corner2IsConvex = function () {
	  return this.m_cornerConvex2;
	};
	e.prototype.GetFirstVertex = function (b) {
	  var c = b.R;
	  return new A(b.position.x + (c.col1.x * this.m_coreV1.x + c.col2.x * this.m_coreV1.y), b.position.y + (c.col1.y * this.m_coreV1.x + c.col2.y * this.m_coreV1.y));
	};
	e.prototype.GetNextEdge = function () {
	  return this.m_nextEdge;
	};
	e.prototype.GetPrevEdge = function () {
	  return this.m_prevEdge;
	};
	e.prototype.Support = function (b, c, d) {
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  var e = b.R,
		f = b.position.x + (e.col1.x * this.m_coreV1.x + e.col2.x * this.m_coreV1.y),
		g = b.position.y + (e.col1.y * this.m_coreV1.x + e.col2.y * this.m_coreV1.y),
		j = b.position.x + (e.col1.x * this.m_coreV2.x + e.col2.x * this.m_coreV2.y);
	  b = b.position.y + (e.col1.y * this.m_coreV2.x + e.col2.y * this.m_coreV2.y);
	  f * c + g * d > j * c + b * d ? (this.s_supportVec.x = f, this.s_supportVec.y = g) : (this.s_supportVec.x = j, this.s_supportVec.y = b);
	  return this.s_supportVec;
	};
	e.prototype.b2EdgeShape = function (c, d) {
	  this.__super.b2Shape.call(this);
	  this.m_type = n.e_edgeShape;
	  this.m_nextEdge = this.m_prevEdge = null;
	  this.m_v1 = c;
	  this.m_v2 = d;
	  this.m_direction.Set(this.m_v2.x - this.m_v1.x, this.m_v2.y - this.m_v1.y);
	  this.m_length = this.m_direction.Normalize();
	  this.m_normal.Set(this.m_direction.y, -this.m_direction.x);
	  this.m_coreV1.Set(-b.b2_toiSlop * (this.m_normal.x - this.m_direction.x) + this.m_v1.x, -b.b2_toiSlop * (this.m_normal.y - this.m_direction.y) + this.m_v1.y);
	  this.m_coreV2.Set(-b.b2_toiSlop * (this.m_normal.x + this.m_direction.x) + this.m_v2.x, -b.b2_toiSlop * (this.m_normal.y + this.m_direction.y) + this.m_v2.y);
	  this.m_cornerDir1 = this.m_normal;
	  this.m_cornerDir2.Set(-this.m_normal.x, -this.m_normal.y);
	};
	e.prototype.SetPrevEdge = function (b, c, d, e) {
	  this.m_prevEdge = b;
	  this.m_coreV1 = c;
	  this.m_cornerDir1 = d;
	  this.m_cornerConvex1 = e;
	};
	e.prototype.SetNextEdge = function (b, c, d, e) {
	  this.m_nextEdge = b;
	  this.m_coreV2 = c;
	  this.m_cornerDir2 = d;
	  this.m_cornerConvex2 = e;
	};
	f.b2MassData = function () {
	  this.mass = 0;
	  this.center = new A(0, 0);
	  this.I = 0;
	};
	Box2D.inherit(j, Box2D.Collision.Shapes.b2Shape);
	j.prototype.__super = Box2D.Collision.Shapes.b2Shape.prototype;
	j.b2PolygonShape = function () {
	  Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
	};
	j.prototype.Copy = function () {
	  var b = new j();
	  b.Set(this);
	  return b;
	};
	j.prototype.Set = function (b) {
	  this.__super.Set.call(this, b);
	  if (Box2D.is(b, j)) {
		b = b instanceof j ? b : null;
		this.m_centroid.SetV(b.m_centroid);
		this.m_vertexCount = b.m_vertexCount;
		this.Reserve(this.m_vertexCount);
		for (var c = 0; c < this.m_vertexCount; c++) this.m_vertices[c].SetV(b.m_vertices[c]), this.m_normals[c].SetV(b.m_normals[c]);
	  }
	};
	j.prototype.SetAsArray = function (b, c) {
	  void 0 === c && (c = 0);
	  for (var d = new Vector(), e = 0, f, e = 0; e < b.length; ++e) f = b[e], d.push(f);
	  this.SetAsVector(d, c);
	};
	j.AsArray = function (b, c) {
	  void 0 === c && (c = 0);
	  var d = new j();
	  d.SetAsArray(b, c);
	  return d;
	};
	j.prototype.SetAsVector = function (c, d) {
	  void 0 === d && (d = 0);
	  0 == d && (d = c.length);
	  b.b2Assert(2 <= d);
	  this.m_vertexCount = d;
	  this.Reserve(d);
	  for (var e = 0, e = 0; e < this.m_vertexCount; e++) this.m_vertices[e].SetV(c[e]);
	  for (e = 0; e < this.m_vertexCount; ++e) {
		var f = parseInt(e),
		  m = parseInt(e + 1 < this.m_vertexCount ? e + 1 : 0),
		  f = g.SubtractVV(this.m_vertices[m], this.m_vertices[f]);
		b.b2Assert(f.LengthSquared() > Number.MIN_VALUE);
		this.m_normals[e].SetV(g.CrossVF(f, 1));
		this.m_normals[e].Normalize();
	  }
	  this.m_centroid = j.ComputeCentroid(this.m_vertices, this.m_vertexCount);
	};
	j.AsVector = function (b, c) {
	  void 0 === c && (c = 0);
	  var d = new j();
	  d.SetAsVector(b, c);
	  return d;
	};
	j.prototype.SetAsBox = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.m_vertexCount = 4;
	  this.Reserve(4);
	  this.m_vertices[0].Set(-b, -c);
	  this.m_vertices[1].Set(b, -c);
	  this.m_vertices[2].Set(b, c);
	  this.m_vertices[3].Set(-b, c);
	  this.m_normals[0].Set(0, -1);
	  this.m_normals[1].Set(1, 0);
	  this.m_normals[2].Set(0, 1);
	  this.m_normals[3].Set(-1, 0);
	  this.m_centroid.SetZero();
	};
	j.AsBox = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  var d = new j();
	  d.SetAsBox(b, c);
	  return d;
	};
	j.prototype.SetAsOrientedBox = function (b, c, d, e) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = null);
	  void 0 === e && (e = 0);
	  this.m_vertexCount = 4;
	  this.Reserve(4);
	  this.m_vertices[0].Set(-b, -c);
	  this.m_vertices[1].Set(b, -c);
	  this.m_vertices[2].Set(b, c);
	  this.m_vertices[3].Set(-b, c);
	  this.m_normals[0].Set(0, -1);
	  this.m_normals[1].Set(1, 0);
	  this.m_normals[2].Set(0, 1);
	  this.m_normals[3].Set(-1, 0);
	  this.m_centroid = d;
	  b = new s();
	  b.position = d;
	  b.R.Set(e);
	  for (d = 0; d < this.m_vertexCount; ++d) this.m_vertices[d] = g.MulX(b, this.m_vertices[d]), this.m_normals[d] = g.MulMV(b.R, this.m_normals[d]);
	};
	j.AsOrientedBox = function (b, c, d, e) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = null);
	  void 0 === e && (e = 0);
	  var f = new j();
	  f.SetAsOrientedBox(b, c, d, e);
	  return f;
	};
	j.prototype.SetAsEdge = function (b, c) {
	  this.m_vertexCount = 2;
	  this.Reserve(2);
	  this.m_vertices[0].SetV(b);
	  this.m_vertices[1].SetV(c);
	  this.m_centroid.x = 0.5 * (b.x + c.x);
	  this.m_centroid.y = 0.5 * (b.y + c.y);
	  this.m_normals[0] = g.CrossVF(g.SubtractVV(c, b), 1);
	  this.m_normals[0].Normalize();
	  this.m_normals[1].x = -this.m_normals[0].x;
	  this.m_normals[1].y = -this.m_normals[0].y;
	};
	j.AsEdge = function (b, c) {
	  var d = new j();
	  d.SetAsEdge(b, c);
	  return d;
	};
	j.prototype.TestPoint = function (b, c) {
	  var d;
	  d = b.R;
	  for (var e = c.x - b.position.x, f = c.y - b.position.y, g = e * d.col1.x + f * d.col1.y, j = e * d.col2.x + f * d.col2.y, m = 0; m < this.m_vertexCount; ++m) if (d = this.m_vertices[m], e = g - d.x, f = j - d.y, d = this.m_normals[m], 0 < d.x * e + d.y * f) return !1;
	  return !0;
	};
	j.prototype.RayCast = function (b, c, d) {
	  var e = 0,
		f = c.maxFraction,
		g = 0,
		j = 0,
		m,
		n,
		g = c.p1.x - d.position.x,
		j = c.p1.y - d.position.y;
	  m = d.R;
	  var s = g * m.col1.x + j * m.col1.y,
		B = g * m.col2.x + j * m.col2.y,
		g = c.p2.x - d.position.x,
		j = c.p2.y - d.position.y;
	  m = d.R;
	  c = g * m.col1.x + j * m.col1.y - s;
	  m = g * m.col2.x + j * m.col2.y - B;
	  for (var C = -1, t = 0; t < this.m_vertexCount; ++t) {
		n = this.m_vertices[t];
		g = n.x - s;
		j = n.y - B;
		n = this.m_normals[t];
		g = n.x * g + n.y * j;
		j = n.x * c + n.y * m;
		if (0 == j) {
		  if (0 > g) return !1;
		} else 0 > j && g < e * j ? (e = g / j, C = t) : 0 < j && g < f * j && (f = g / j);
		if (f < e - Number.MIN_VALUE) return !1;
	  }
	  return 0 <= C ? (b.fraction = e, m = d.R, n = this.m_normals[C], b.normal.x = m.col1.x * n.x + m.col2.x * n.y, b.normal.y = m.col1.y * n.x + m.col2.y * n.y, !0) : !1;
	};
	j.prototype.ComputeAABB = function (b, c) {
	  for (var d = c.R, e = this.m_vertices[0], f = c.position.x + (d.col1.x * e.x + d.col2.x * e.y), g = c.position.y + (d.col1.y * e.x + d.col2.y * e.y), j = f, m = g, n = 1; n < this.m_vertexCount; ++n) var e = this.m_vertices[n], s = c.position.x + (d.col1.x * e.x + d.col2.x * e.y), e = c.position.y + (d.col1.y * e.x + d.col2.y * e.y), f = f < s ? f : s, g = g < e ? g : e, j = j > s ? j : s, m = m > e ? m : e;
	  b.lowerBound.x = f - this.m_radius;
	  b.lowerBound.y = g - this.m_radius;
	  b.upperBound.x = j + this.m_radius;
	  b.upperBound.y = m + this.m_radius;
	};
	j.prototype.ComputeMass = function (b, c) {
	  void 0 === c && (c = 0);
	  if (2 == this.m_vertexCount) b.center.x = 0.5 * (this.m_vertices[0].x + this.m_vertices[1].x), b.center.y = 0.5 * (this.m_vertices[0].y + this.m_vertices[1].y), b.mass = 0, b.I = 0;else {
		for (var d = 0, e = 0, f = 0, g = 0, j = 1 / 3, m = 0; m < this.m_vertexCount; ++m) var n = this.m_vertices[m], s = m + 1 < this.m_vertexCount ? this.m_vertices[parseInt(m + 1)] : this.m_vertices[0], B = n.x - 0, C = n.y - 0, t = s.x - 0, z = s.y - 0, I = B * z - C * t, E = 0.5 * I, f = f + E, d = d + E * j * (0 + n.x + s.x), e = e + E * j * (0 + n.y + s.y), n = B, g = g + I * (j * (0.25 * (n * n + t * n + t * t) + (0 * n + 0 * t)) + 0 + (j * (0.25 * (C * C + z * C + z * z) + (0 * C + 0 * z)) + 0));
		b.mass = c * f;
		b.center.Set(d * (1 / f), e * (1 / f));
		b.I = c * g;
	  }
	};
	j.prototype.ComputeSubmergedArea = function (b, c, d, e) {
	  void 0 === c && (c = 0);
	  var j = g.MulTMV(d.R, b),
		m = c - g.Dot(b, d.position),
		n = new Vector_a2j_Number(),
		s = 0,
		B = -1;
	  c = -1;
	  var C = !1;
	  for (b = b = 0; b < this.m_vertexCount; ++b) {
		n[b] = g.Dot(j, this.m_vertices[b]) - m;
		var D = n[b] < -Number.MIN_VALUE;
		0 < b && (D ? C || (B = b - 1, s++) : C && (c = b - 1, s++));
		C = D;
	  }
	  switch (s) {
		case 0:
		  return C ? (b = new f(), this.ComputeMass(b, 1), e.SetV(g.MulX(d, b.center)), b.mass) : 0;
		case 1:
		  -1 == B ? B = this.m_vertexCount - 1 : c = this.m_vertexCount - 1;
	  }
	  b = parseInt((B + 1) % this.m_vertexCount);
	  j = parseInt((c + 1) % this.m_vertexCount);
	  m = (0 - n[B]) / (n[b] - n[B]);
	  n = (0 - n[c]) / (n[j] - n[c]);
	  B = new A(this.m_vertices[B].x * (1 - m) + this.m_vertices[b].x * m, this.m_vertices[B].y * (1 - m) + this.m_vertices[b].y * m);
	  c = new A(this.m_vertices[c].x * (1 - n) + this.m_vertices[j].x * n, this.m_vertices[c].y * (1 - n) + this.m_vertices[j].y * n);
	  n = 0;
	  m = new A();
	  for (s = this.m_vertices[b]; b != j;) b = (b + 1) % this.m_vertexCount, C = b == j ? c : this.m_vertices[b], D = 0.5 * ((s.x - B.x) * (C.y - B.y) - (s.y - B.y) * (C.x - B.x)), n += D, m.x += D * (B.x + s.x + C.x) / 3, m.y += D * (B.y + s.y + C.y) / 3, s = C;
	  m.Multiply(1 / n);
	  e.SetV(g.MulX(d, m));
	  return n;
	};
	j.prototype.GetVertexCount = function () {
	  return this.m_vertexCount;
	};
	j.prototype.GetVertices = function () {
	  return this.m_vertices;
	};
	j.prototype.GetNormals = function () {
	  return this.m_normals;
	};
	j.prototype.GetSupport = function (b) {
	  for (var c = 0, d = this.m_vertices[0].x * b.x + this.m_vertices[0].y * b.y, e = 1; e < this.m_vertexCount; ++e) {
		var f = this.m_vertices[e].x * b.x + this.m_vertices[e].y * b.y;
		f > d && (c = e, d = f);
	  }
	  return c;
	};
	j.prototype.GetSupportVertex = function (b) {
	  for (var c = 0, d = this.m_vertices[0].x * b.x + this.m_vertices[0].y * b.y, e = 1; e < this.m_vertexCount; ++e) {
		var f = this.m_vertices[e].x * b.x + this.m_vertices[e].y * b.y;
		f > d && (c = e, d = f);
	  }
	  return this.m_vertices[c];
	};
	j.prototype.Validate = function () {
	  return !1;
	};
	j.prototype.b2PolygonShape = function () {
	  this.__super.b2Shape.call(this);
	  this.m_type = n.e_polygonShape;
	  this.m_centroid = new A();
	  this.m_vertices = new Vector();
	  this.m_normals = new Vector();
	};
	j.prototype.Reserve = function (b) {
	  void 0 === b && (b = 0);
	  for (var c = parseInt(this.m_vertices.length); c < b; c++) this.m_vertices[c] = new A(), this.m_normals[c] = new A();
	};
	j.ComputeCentroid = function (b, c) {
	  void 0 === c && (c = 0);
	  for (var d = new A(), e = 0, f = 1 / 3, g = 0; g < c; ++g) {
		var j = b[g],
		  m = g + 1 < c ? b[parseInt(g + 1)] : b[0],
		  n = 0.5 * ((j.x - 0) * (m.y - 0) - (j.y - 0) * (m.x - 0)),
		  e = e + n;
		d.x += n * f * (0 + j.x + m.x);
		d.y += n * f * (0 + j.y + m.y);
	  }
	  d.x *= 1 / e;
	  d.y *= 1 / e;
	  return d;
	};
	j.ComputeOBB = function (b, c, d) {
	  void 0 === d && (d = 0);
	  for (var e = 0, f = new Vector(d + 1), e = 0; e < d; ++e) f[e] = c[e];
	  f[d] = f[0];
	  c = Number.MAX_VALUE;
	  for (e = 1; e <= d; ++e) {
		for (var g = f[parseInt(e - 1)], j = f[e].x - g.x, m = f[e].y - g.y, n = Math.sqrt(j * j + m * m), j = j / n, m = m / n, s = -m, B = j, C = n = Number.MAX_VALUE, t = -Number.MAX_VALUE, z = -Number.MAX_VALUE, I = 0; I < d; ++I) {
		  var E = f[I].x - g.x,
			J = f[I].y - g.y,
			ba = j * E + m * J,
			E = s * E + B * J;
		  ba < n && (n = ba);
		  E < C && (C = E);
		  ba > t && (t = ba);
		  E > z && (z = E);
		}
		I = (t - n) * (z - C);
		I < 0.95 * c && (c = I, b.R.col1.x = j, b.R.col1.y = m, b.R.col2.x = s, b.R.col2.y = B, j = 0.5 * (n + t), m = 0.5 * (C + z), s = b.R, b.center.x = g.x + (s.col1.x * j + s.col2.x * m), b.center.y = g.y + (s.col1.y * j + s.col2.y * m), b.extents.x = 0.5 * (t - n), b.extents.y = 0.5 * (z - C));
	  }
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.Shapes.b2PolygonShape.s_mat = new m();
	});
	n.b2Shape = function () {};
	n.prototype.Copy = function () {
	  return null;
	};
	n.prototype.Set = function (b) {
	  this.m_radius = b.m_radius;
	};
	n.prototype.GetType = function () {
	  return this.m_type;
	};
	n.prototype.TestPoint = function () {
	  return !1;
	};
	n.prototype.RayCast = function () {
	  return !1;
	};
	n.prototype.ComputeAABB = function () {};
	n.prototype.ComputeMass = function () {};
	n.prototype.ComputeSubmergedArea = function () {
	  return 0;
	};
	n.TestOverlap = function (b, c, d, e) {
	  var f = new C();
	  f.proxyA = new F();
	  f.proxyA.Set(b);
	  f.proxyB = new F();
	  f.proxyB.Set(d);
	  f.transformA = c;
	  f.transformB = e;
	  f.useRadii = !0;
	  b = new G();
	  b.count = 0;
	  c = new D();
	  B.Distance(c, b, f);
	  return c.distance < 10 * Number.MIN_VALUE;
	};
	n.prototype.b2Shape = function () {
	  this.m_type = n.e_unknownShape;
	  this.m_radius = b.b2_linearSlop;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Collision.Shapes.b2Shape.e_unknownShape = -1;
	  Box2D.Collision.Shapes.b2Shape.e_circleShape = 0;
	  Box2D.Collision.Shapes.b2Shape.e_polygonShape = 1;
	  Box2D.Collision.Shapes.b2Shape.e_edgeShape = 2;
	  Box2D.Collision.Shapes.b2Shape.e_shapeTypeCount = 3;
	  Box2D.Collision.Shapes.b2Shape.e_hitCollide = 1;
	  Box2D.Collision.Shapes.b2Shape.e_missCollide = 0;
	  Box2D.Collision.Shapes.b2Shape.e_startsInsideCollide = -1;
	});
  })();
  (function () {
	var b = Box2D.Common.b2Color,
	  c = Box2D.Common.b2Settings,
	  d = Box2D.Common.Math.b2Math;
	b.b2Color = function () {
	  this._b = this._g = this._r = 0;
	};
	b.prototype.b2Color = function (b, c, j) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === j && (j = 0);
	  this._r = Box2D.parseUInt(255 * d.Clamp(b, 0, 1));
	  this._g = Box2D.parseUInt(255 * d.Clamp(c, 0, 1));
	  this._b = Box2D.parseUInt(255 * d.Clamp(j, 0, 1));
	};
	b.prototype.Set = function (b, c, j) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === j && (j = 0);
	  this._r = Box2D.parseUInt(255 * d.Clamp(b, 0, 1));
	  this._g = Box2D.parseUInt(255 * d.Clamp(c, 0, 1));
	  this._b = Box2D.parseUInt(255 * d.Clamp(j, 0, 1));
	};
	Object.defineProperty(b.prototype, "r", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._r = Box2D.parseUInt(255 * d.Clamp(b, 0, 1));
	  }
	});
	Object.defineProperty(b.prototype, "g", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._g = Box2D.parseUInt(255 * d.Clamp(b, 0, 1));
	  }
	});
	Object.defineProperty(b.prototype, "b", {
	  enumerable: !1,
	  configurable: !0,
	  set: function (b) {
		void 0 === b && (b = 0);
		this._b = Box2D.parseUInt(255 * d.Clamp(b, 0, 1));
	  }
	});
	Object.defineProperty(b.prototype, "color", {
	  enumerable: !1,
	  configurable: !0,
	  get: function () {
		return this._r << 16 | this._g << 8 | this._b;
	  }
	});
	c.b2Settings = function () {};
	c.b2MixFriction = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  return Math.sqrt(b * c);
	};
	c.b2MixRestitution = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  return b > c ? b : c;
	};
	c.b2Assert = function (b) {
	  if (!b) throw "Assertion Failed";
	};
	Box2D.postDefs.push(function () {
	  Box2D.Common.b2Settings.VERSION = "2.1alpha";
	  Box2D.Common.b2Settings.USHRT_MAX = 65535;
	  Box2D.Common.b2Settings.b2_pi = Math.PI;
	  Box2D.Common.b2Settings.b2_maxManifoldPoints = 2;
	  Box2D.Common.b2Settings.b2_aabbExtension = 0.1;
	  Box2D.Common.b2Settings.b2_aabbMultiplier = 2;
	  Box2D.Common.b2Settings.b2_polygonRadius = 2 * c.b2_linearSlop;
	  Box2D.Common.b2Settings.b2_linearSlop = 0.005;
	  Box2D.Common.b2Settings.b2_angularSlop = 2 / 180 * c.b2_pi;
	  Box2D.Common.b2Settings.b2_toiSlop = 8 * c.b2_linearSlop;
	  Box2D.Common.b2Settings.b2_maxTOIContactsPerIsland = 32;
	  Box2D.Common.b2Settings.b2_maxTOIJointsPerIsland = 32;
	  Box2D.Common.b2Settings.b2_velocityThreshold = 1;
	  Box2D.Common.b2Settings.b2_maxLinearCorrection = 0.2;
	  Box2D.Common.b2Settings.b2_maxAngularCorrection = 8 / 180 * c.b2_pi;
	  Box2D.Common.b2Settings.b2_maxTranslation = 2;
	  Box2D.Common.b2Settings.b2_maxTranslationSquared = c.b2_maxTranslation * c.b2_maxTranslation;
	  Box2D.Common.b2Settings.b2_maxRotation = 0.5 * c.b2_pi;
	  Box2D.Common.b2Settings.b2_maxRotationSquared = c.b2_maxRotation * c.b2_maxRotation;
	  Box2D.Common.b2Settings.b2_contactBaumgarte = 0.2;
	  Box2D.Common.b2Settings.b2_timeToSleep = 0.5;
	  Box2D.Common.b2Settings.b2_linearSleepTolerance = 0.01;
	  Box2D.Common.b2Settings.b2_angularSleepTolerance = 2 / 180 * c.b2_pi;
	});
  })();
  (function () {
	var b = Box2D.Common.Math.b2Mat22,
	  c = Box2D.Common.Math.b2Mat33,
	  d = Box2D.Common.Math.b2Math,
	  e = Box2D.Common.Math.b2Sweep,
	  f = Box2D.Common.Math.b2Transform,
	  j = Box2D.Common.Math.b2Vec2,
	  n = Box2D.Common.Math.b2Vec3;
	b.b2Mat22 = function () {
	  this.col1 = new j();
	  this.col2 = new j();
	};
	b.prototype.b2Mat22 = function () {
	  this.SetIdentity();
	};
	b.FromAngle = function (c) {
	  void 0 === c && (c = 0);
	  var d = new b();
	  d.Set(c);
	  return d;
	};
	b.FromVV = function (c, d) {
	  var e = new b();
	  e.SetVV(c, d);
	  return e;
	};
	b.prototype.Set = function (b) {
	  void 0 === b && (b = 0);
	  var c = Math.cos(b);
	  b = Math.sin(b);
	  this.col1.x = c;
	  this.col2.x = -b;
	  this.col1.y = b;
	  this.col2.y = c;
	};
	b.prototype.SetVV = function (b, c) {
	  this.col1.SetV(b);
	  this.col2.SetV(c);
	};
	b.prototype.Copy = function () {
	  var c = new b();
	  c.SetM(this);
	  return c;
	};
	b.prototype.SetM = function (b) {
	  this.col1.SetV(b.col1);
	  this.col2.SetV(b.col2);
	};
	b.prototype.AddM = function (b) {
	  this.col1.x += b.col1.x;
	  this.col1.y += b.col1.y;
	  this.col2.x += b.col2.x;
	  this.col2.y += b.col2.y;
	};
	b.prototype.SetIdentity = function () {
	  this.col1.x = 1;
	  this.col2.x = 0;
	  this.col1.y = 0;
	  this.col2.y = 1;
	};
	b.prototype.SetZero = function () {
	  this.col1.x = 0;
	  this.col2.x = 0;
	  this.col1.y = 0;
	  this.col2.y = 0;
	};
	b.prototype.GetAngle = function () {
	  return Math.atan2(this.col1.y, this.col1.x);
	};
	b.prototype.GetInverse = function (b) {
	  var c = this.col1.x,
		d = this.col2.x,
		e = this.col1.y,
		f = this.col2.y,
		j = c * f - d * e;
	  0 != j && (j = 1 / j);
	  b.col1.x = j * f;
	  b.col2.x = -j * d;
	  b.col1.y = -j * e;
	  b.col2.y = j * c;
	  return b;
	};
	b.prototype.Solve = function (b, c, d) {
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  var e = this.col1.x,
		f = this.col2.x,
		j = this.col1.y,
		n = this.col2.y,
		F = e * n - f * j;
	  0 != F && (F = 1 / F);
	  b.x = F * (n * c - f * d);
	  b.y = F * (e * d - j * c);
	  return b;
	};
	b.prototype.Abs = function () {
	  this.col1.Abs();
	  this.col2.Abs();
	};
	c.b2Mat33 = function () {
	  this.col1 = new n();
	  this.col2 = new n();
	  this.col3 = new n();
	};
	c.prototype.b2Mat33 = function (b, c, d) {
	  void 0 === b && (b = null);
	  void 0 === c && (c = null);
	  void 0 === d && (d = null);
	  !b && !c && !d ? (this.col1.SetZero(), this.col2.SetZero(), this.col3.SetZero()) : (this.col1.SetV(b), this.col2.SetV(c), this.col3.SetV(d));
	};
	c.prototype.SetVVV = function (b, c, d) {
	  this.col1.SetV(b);
	  this.col2.SetV(c);
	  this.col3.SetV(d);
	};
	c.prototype.Copy = function () {
	  return new c(this.col1, this.col2, this.col3);
	};
	c.prototype.SetM = function (b) {
	  this.col1.SetV(b.col1);
	  this.col2.SetV(b.col2);
	  this.col3.SetV(b.col3);
	};
	c.prototype.AddM = function (b) {
	  this.col1.x += b.col1.x;
	  this.col1.y += b.col1.y;
	  this.col1.z += b.col1.z;
	  this.col2.x += b.col2.x;
	  this.col2.y += b.col2.y;
	  this.col2.z += b.col2.z;
	  this.col3.x += b.col3.x;
	  this.col3.y += b.col3.y;
	  this.col3.z += b.col3.z;
	};
	c.prototype.SetIdentity = function () {
	  this.col1.x = 1;
	  this.col2.x = 0;
	  this.col3.x = 0;
	  this.col1.y = 0;
	  this.col2.y = 1;
	  this.col3.y = 0;
	  this.col1.z = 0;
	  this.col2.z = 0;
	  this.col3.z = 1;
	};
	c.prototype.SetZero = function () {
	  this.col1.x = 0;
	  this.col2.x = 0;
	  this.col3.x = 0;
	  this.col1.y = 0;
	  this.col2.y = 0;
	  this.col3.y = 0;
	  this.col1.z = 0;
	  this.col2.z = 0;
	  this.col3.z = 0;
	};
	c.prototype.Solve22 = function (b, c, d) {
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  var e = this.col1.x,
		f = this.col2.x,
		j = this.col1.y,
		n = this.col2.y,
		F = e * n - f * j;
	  0 != F && (F = 1 / F);
	  b.x = F * (n * c - f * d);
	  b.y = F * (e * d - j * c);
	  return b;
	};
	c.prototype.Solve33 = function (b, c, d, e) {
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  void 0 === e && (e = 0);
	  var f = this.col1.x,
		j = this.col1.y,
		n = this.col1.z,
		F = this.col2.x,
		G = this.col2.y,
		u = this.col2.z,
		H = this.col3.x,
		M = this.col3.y,
		N = this.col3.z,
		P = f * (G * N - u * M) + j * (u * H - F * N) + n * (F * M - G * H);
	  0 != P && (P = 1 / P);
	  b.x = P * (c * (G * N - u * M) + d * (u * H - F * N) + e * (F * M - G * H));
	  b.y = P * (f * (d * N - e * M) + j * (e * H - c * N) + n * (c * M - d * H));
	  b.z = P * (f * (G * e - u * d) + j * (u * c - F * e) + n * (F * d - G * c));
	  return b;
	};
	d.b2Math = function () {};
	d.IsValid = function (b) {
	  void 0 === b && (b = 0);
	  return isFinite(b);
	};
	d.Dot = function (b, c) {
	  return b.x * c.x + b.y * c.y;
	};
	d.CrossVV = function (b, c) {
	  return b.x * c.y - b.y * c.x;
	};
	d.CrossVF = function (b, c) {
	  void 0 === c && (c = 0);
	  return new j(c * b.y, -c * b.x);
	};
	d.CrossFV = function (b, c) {
	  void 0 === b && (b = 0);
	  return new j(-b * c.y, b * c.x);
	};
	d.MulMV = function (b, c) {
	  return new j(b.col1.x * c.x + b.col2.x * c.y, b.col1.y * c.x + b.col2.y * c.y);
	};
	d.MulTMV = function (b, c) {
	  return new j(d.Dot(c, b.col1), d.Dot(c, b.col2));
	};
	d.MulX = function (b, c) {
	  var e = d.MulMV(b.R, c);
	  e.x += b.position.x;
	  e.y += b.position.y;
	  return e;
	};
	d.MulXT = function (b, c) {
	  var e = d.SubtractVV(c, b.position),
		f = e.x * b.R.col1.x + e.y * b.R.col1.y;
	  e.y = e.x * b.R.col2.x + e.y * b.R.col2.y;
	  e.x = f;
	  return e;
	};
	d.AddVV = function (b, c) {
	  return new j(b.x + c.x, b.y + c.y);
	};
	d.SubtractVV = function (b, c) {
	  return new j(b.x - c.x, b.y - c.y);
	};
	d.Distance = function (b, c) {
	  var d = b.x - c.x,
		e = b.y - c.y;
	  return Math.sqrt(d * d + e * e);
	};
	d.DistanceSquared = function (b, c) {
	  var d = b.x - c.x,
		e = b.y - c.y;
	  return d * d + e * e;
	};
	d.MulFV = function (b, c) {
	  void 0 === b && (b = 0);
	  return new j(b * c.x, b * c.y);
	};
	d.AddMM = function (c, e) {
	  return b.FromVV(d.AddVV(c.col1, e.col1), d.AddVV(c.col2, e.col2));
	};
	d.MulMM = function (c, e) {
	  return b.FromVV(d.MulMV(c, e.col1), d.MulMV(c, e.col2));
	};
	d.MulTMM = function (c, e) {
	  var f = new j(d.Dot(c.col1, e.col1), d.Dot(c.col2, e.col1)),
		n = new j(d.Dot(c.col1, e.col2), d.Dot(c.col2, e.col2));
	  return b.FromVV(f, n);
	};
	d.Abs = function (b) {
	  void 0 === b && (b = 0);
	  return 0 < b ? b : -b;
	};
	d.AbsV = function (b) {
	  return new j(d.Abs(b.x), d.Abs(b.y));
	};
	d.AbsM = function (c) {
	  return b.FromVV(d.AbsV(c.col1), d.AbsV(c.col2));
	};
	d.Min = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  return b < c ? b : c;
	};
	d.MinV = function (b, c) {
	  return new j(d.Min(b.x, c.x), d.Min(b.y, c.y));
	};
	d.Max = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  return b > c ? b : c;
	};
	d.MaxV = function (b, c) {
	  return new j(d.Max(b.x, c.x), d.Max(b.y, c.y));
	};
	d.Clamp = function (b, c, d) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  return b < c ? c : b > d ? d : b;
	};
	d.ClampV = function (b, c, e) {
	  return d.MaxV(c, d.MinV(b, e));
	};
	d.Swap = function (b, c) {
	  var d = b[0];
	  b[0] = c[0];
	  c[0] = d;
	};
	d.Random = function () {
	  return 2 * Math.random() - 1;
	};
	d.RandomRange = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  var d = Math.random();
	  return (c - b) * d + b;
	};
	d.NextPowerOfTwo = function (b) {
	  void 0 === b && (b = 0);
	  b |= b >> 1 & 2147483647;
	  b |= b >> 2 & 1073741823;
	  b |= b >> 4 & 268435455;
	  b |= b >> 8 & 16777215;
	  return (b | b >> 16 & 65535) + 1;
	};
	d.IsPowerOfTwo = function (b) {
	  void 0 === b && (b = 0);
	  return 0 < b && 0 == (b & b - 1);
	};
	Box2D.postDefs.push(function () {
	  Box2D.Common.Math.b2Math.b2Vec2_zero = new j(0, 0);
	  Box2D.Common.Math.b2Math.b2Mat22_identity = b.FromVV(new j(1, 0), new j(0, 1));
	  Box2D.Common.Math.b2Math.b2Transform_identity = new f(d.b2Vec2_zero, d.b2Mat22_identity);
	});
	e.b2Sweep = function () {
	  this.localCenter = new j();
	  this.c0 = new j();
	  this.c = new j();
	};
	e.prototype.Set = function (b) {
	  this.localCenter.SetV(b.localCenter);
	  this.c0.SetV(b.c0);
	  this.c.SetV(b.c);
	  this.a0 = b.a0;
	  this.a = b.a;
	  this.t0 = b.t0;
	};
	e.prototype.Copy = function () {
	  var b = new e();
	  b.localCenter.SetV(this.localCenter);
	  b.c0.SetV(this.c0);
	  b.c.SetV(this.c);
	  b.a0 = this.a0;
	  b.a = this.a;
	  b.t0 = this.t0;
	  return b;
	};
	e.prototype.GetTransform = function (b, c) {
	  void 0 === c && (c = 0);
	  b.position.x = (1 - c) * this.c0.x + c * this.c.x;
	  b.position.y = (1 - c) * this.c0.y + c * this.c.y;
	  b.R.Set((1 - c) * this.a0 + c * this.a);
	  var d = b.R;
	  b.position.x -= d.col1.x * this.localCenter.x + d.col2.x * this.localCenter.y;
	  b.position.y -= d.col1.y * this.localCenter.x + d.col2.y * this.localCenter.y;
	};
	e.prototype.Advance = function (b) {
	  void 0 === b && (b = 0);
	  if (this.t0 < b && 1 - this.t0 > Number.MIN_VALUE) {
		var c = (b - this.t0) / (1 - this.t0);
		this.c0.x = (1 - c) * this.c0.x + c * this.c.x;
		this.c0.y = (1 - c) * this.c0.y + c * this.c.y;
		this.a0 = (1 - c) * this.a0 + c * this.a;
		this.t0 = b;
	  }
	};
	f.b2Transform = function () {
	  this.position = new j();
	  this.R = new b();
	};
	f.prototype.b2Transform = function (b, c) {
	  void 0 === b && (b = null);
	  void 0 === c && (c = null);
	  b && (this.position.SetV(b), this.R.SetM(c));
	};
	f.prototype.Initialize = function (b, c) {
	  this.position.SetV(b);
	  this.R.SetM(c);
	};
	f.prototype.SetIdentity = function () {
	  this.position.SetZero();
	  this.R.SetIdentity();
	};
	f.prototype.Set = function (b) {
	  this.position.SetV(b.position);
	  this.R.SetM(b.R);
	};
	f.prototype.GetAngle = function () {
	  return Math.atan2(this.R.col1.y, this.R.col1.x);
	};
	j.b2Vec2 = function () {};
	j.prototype.b2Vec2 = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.x = b;
	  this.y = c;
	};
	j.prototype.SetZero = function () {
	  this.y = this.x = 0;
	};
	j.prototype.Set = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.x = b;
	  this.y = c;
	};
	j.prototype.SetV = function (b) {
	  this.x = b.x;
	  this.y = b.y;
	};
	j.prototype.GetNegative = function () {
	  return new j(-this.x, -this.y);
	};
	j.prototype.NegativeSelf = function () {
	  this.x = -this.x;
	  this.y = -this.y;
	};
	j.Make = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  return new j(b, c);
	};
	j.prototype.Copy = function () {
	  return new j(this.x, this.y);
	};
	j.prototype.Add = function (b) {
	  this.x += b.x;
	  this.y += b.y;
	};
	j.prototype.Subtract = function (b) {
	  this.x -= b.x;
	  this.y -= b.y;
	};
	j.prototype.Multiply = function (b) {
	  void 0 === b && (b = 0);
	  this.x *= b;
	  this.y *= b;
	};
	j.prototype.MulM = function (b) {
	  var c = this.x;
	  this.x = b.col1.x * c + b.col2.x * this.y;
	  this.y = b.col1.y * c + b.col2.y * this.y;
	};
	j.prototype.MulTM = function (b) {
	  var c = d.Dot(this, b.col1);
	  this.y = d.Dot(this, b.col2);
	  this.x = c;
	};
	j.prototype.CrossVF = function (b) {
	  void 0 === b && (b = 0);
	  var c = this.x;
	  this.x = b * this.y;
	  this.y = -b * c;
	};
	j.prototype.CrossFV = function (b) {
	  void 0 === b && (b = 0);
	  var c = this.x;
	  this.x = -b * this.y;
	  this.y = b * c;
	};
	j.prototype.MinV = function (b) {
	  this.x = this.x < b.x ? this.x : b.x;
	  this.y = this.y < b.y ? this.y : b.y;
	};
	j.prototype.MaxV = function (b) {
	  this.x = this.x > b.x ? this.x : b.x;
	  this.y = this.y > b.y ? this.y : b.y;
	};
	j.prototype.Abs = function () {
	  0 > this.x && (this.x = -this.x);
	  0 > this.y && (this.y = -this.y);
	};
	j.prototype.Length = function () {
	  return Math.sqrt(this.x * this.x + this.y * this.y);
	};
	j.prototype.LengthSquared = function () {
	  return this.x * this.x + this.y * this.y;
	};
	j.prototype.Normalize = function () {
	  var b = Math.sqrt(this.x * this.x + this.y * this.y);
	  if (b < Number.MIN_VALUE) return 0;
	  var c = 1 / b;
	  this.x *= c;
	  this.y *= c;
	  return b;
	};
	j.prototype.IsValid = function () {
	  return d.IsValid(this.x) && d.IsValid(this.y);
	};
	n.b2Vec3 = function () {};
	n.prototype.b2Vec3 = function (b, c, d) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  this.x = b;
	  this.y = c;
	  this.z = d;
	};
	n.prototype.SetZero = function () {
	  this.x = this.y = this.z = 0;
	};
	n.prototype.Set = function (b, c, d) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  this.x = b;
	  this.y = c;
	  this.z = d;
	};
	n.prototype.SetV = function (b) {
	  this.x = b.x;
	  this.y = b.y;
	  this.z = b.z;
	};
	n.prototype.GetNegative = function () {
	  return new n(-this.x, -this.y, -this.z);
	};
	n.prototype.NegativeSelf = function () {
	  this.x = -this.x;
	  this.y = -this.y;
	  this.z = -this.z;
	};
	n.prototype.Copy = function () {
	  return new n(this.x, this.y, this.z);
	};
	n.prototype.Add = function (b) {
	  this.x += b.x;
	  this.y += b.y;
	  this.z += b.z;
	};
	n.prototype.Subtract = function (b) {
	  this.x -= b.x;
	  this.y -= b.y;
	  this.z -= b.z;
	};
	n.prototype.Multiply = function (b) {
	  void 0 === b && (b = 0);
	  this.x *= b;
	  this.y *= b;
	  this.z *= b;
	};
  })();
  (function () {
	var b = Box2D.Common.Math.b2Math,
	  c = Box2D.Common.Math.b2Sweep,
	  d = Box2D.Common.Math.b2Transform,
	  e = Box2D.Common.Math.b2Vec2,
	  f = Box2D.Common.b2Color,
	  j = Box2D.Common.b2Settings,
	  n = Box2D.Collision.b2AABB,
	  m = Box2D.Collision.b2ContactPoint,
	  g = Box2D.Collision.b2DynamicTreeBroadPhase,
	  s = Box2D.Collision.b2RayCastInput,
	  A = Box2D.Collision.b2RayCastOutput,
	  B = Box2D.Collision.Shapes.b2CircleShape,
	  C = Box2D.Collision.Shapes.b2EdgeShape,
	  D = Box2D.Collision.Shapes.b2MassData,
	  F = Box2D.Collision.Shapes.b2PolygonShape,
	  G = Box2D.Collision.Shapes.b2Shape,
	  u = Box2D.Dynamics.b2Body,
	  H = Box2D.Dynamics.b2BodyDef,
	  M = Box2D.Dynamics.b2ContactFilter,
	  N = Box2D.Dynamics.b2ContactImpulse,
	  P = Box2D.Dynamics.b2ContactListener,
	  S = Box2D.Dynamics.b2ContactManager,
	  K = Box2D.Dynamics.b2DebugDraw,
	  ha = Box2D.Dynamics.b2DestructionListener,
	  Q = Box2D.Dynamics.b2FilterData,
	  R = Box2D.Dynamics.b2Fixture,
	  ca = Box2D.Dynamics.b2FixtureDef,
	  W = Box2D.Dynamics.b2Island,
	  t = Box2D.Dynamics.b2TimeStep,
	  z = Box2D.Dynamics.b2World,
	  I = Box2D.Dynamics.Contacts.b2Contact,
	  E = Box2D.Dynamics.Contacts.b2ContactFactory,
	  J = Box2D.Dynamics.Contacts.b2ContactSolver,
	  ba = Box2D.Dynamics.Joints.b2Joint,
	  T = Box2D.Dynamics.Joints.b2PulleyJoint;
	u.b2Body = function () {
	  this.m_xf = new d();
	  this.m_sweep = new c();
	  this.m_linearVelocity = new e();
	  this.m_force = new e();
	};
	u.prototype.connectEdges = function (c, d, e) {
	  void 0 === e && (e = 0);
	  var f = Math.atan2(d.GetDirectionVector().y, d.GetDirectionVector().x);
	  e = b.MulFV(Math.tan(0.5 * (f - e)), d.GetDirectionVector());
	  e = b.SubtractVV(e, d.GetNormalVector());
	  e = b.MulFV(j.b2_toiSlop, e);
	  e = b.AddVV(e, d.GetVertex1());
	  var g = b.AddVV(c.GetDirectionVector(), d.GetDirectionVector());
	  g.Normalize();
	  var t = 0 < b.Dot(c.GetDirectionVector(), d.GetNormalVector());
	  c.SetNextEdge(d, e, g, t);
	  d.SetPrevEdge(c, e, g, t);
	  return f;
	};
	u.prototype.CreateFixture = function (b) {
	  if (!0 == this.m_world.IsLocked()) return null;
	  var c = new R();
	  c.Create(this, this.m_xf, b);
	  this.m_flags & u.e_activeFlag && c.CreateProxy(this.m_world.m_contactManager.m_broadPhase, this.m_xf);
	  c.m_next = this.m_fixtureList;
	  this.m_fixtureList = c;
	  ++this.m_fixtureCount;
	  c.m_body = this;
	  0 < c.m_density && this.ResetMassData();
	  this.m_world.m_flags |= z.e_newFixture;
	  return c;
	};
	u.prototype.CreateFixture2 = function (b, c) {
	  void 0 === c && (c = 0);
	  var d = new ca();
	  d.shape = b;
	  d.density = c;
	  return this.CreateFixture(d);
	};
	u.prototype.DestroyFixture = function (b) {
	  if (!0 != this.m_world.IsLocked()) {
		for (var c = this.m_fixtureList, d = null; null != c;) {
		  if (c == b) {
			d ? d.m_next = b.m_next : this.m_fixtureList = b.m_next;
			break;
		  }
		  d = c;
		  c = c.m_next;
		}
		for (c = this.m_contactList; c;) {
		  var d = c.contact,
			c = c.next,
			e = d.GetFixtureA(),
			f = d.GetFixtureB();
		  (b == e || b == f) && this.m_world.m_contactManager.Destroy(d);
		}
		this.m_flags & u.e_activeFlag && b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
		b.Destroy();
		b.m_body = null;
		b.m_next = null;
		--this.m_fixtureCount;
		this.ResetMassData();
	  }
	};
	u.prototype.SetPositionAndAngle = function (b, c) {
	  void 0 === c && (c = 0);
	  var d;
	  if (!0 != this.m_world.IsLocked()) {
		this.m_xf.R.Set(c);
		this.m_xf.position.SetV(b);
		d = this.m_xf.R;
		var e = this.m_sweep.localCenter;
		this.m_sweep.c.x = d.col1.x * e.x + d.col2.x * e.y;
		this.m_sweep.c.y = d.col1.y * e.x + d.col2.y * e.y;
		this.m_sweep.c.x += this.m_xf.position.x;
		this.m_sweep.c.y += this.m_xf.position.y;
		this.m_sweep.c0.SetV(this.m_sweep.c);
		this.m_sweep.a0 = this.m_sweep.a = c;
		e = this.m_world.m_contactManager.m_broadPhase;
		for (d = this.m_fixtureList; d; d = d.m_next) d.Synchronize(e, this.m_xf, this.m_xf);
		this.m_world.m_contactManager.FindNewContacts();
	  }
	};
	u.prototype.SetTransform = function (b) {
	  this.SetPositionAndAngle(b.position, b.GetAngle());
	};
	u.prototype.GetTransform = function () {
	  return this.m_xf;
	};
	u.prototype.GetPosition = function () {
	  return this.m_xf.position;
	};
	u.prototype.SetPosition = function (b) {
	  this.SetPositionAndAngle(b, this.GetAngle());
	};
	u.prototype.GetAngle = function () {
	  return this.m_sweep.a;
	};
	u.prototype.SetAngle = function (b) {
	  void 0 === b && (b = 0);
	  this.SetPositionAndAngle(this.GetPosition(), b);
	};
	u.prototype.GetWorldCenter = function () {
	  return this.m_sweep.c;
	};
	u.prototype.GetLocalCenter = function () {
	  return this.m_sweep.localCenter;
	};
	u.prototype.SetLinearVelocity = function (b) {
	  this.m_type != u.b2_staticBody && this.m_linearVelocity.SetV(b);
	};
	u.prototype.GetLinearVelocity = function () {
	  return this.m_linearVelocity;
	};
	u.prototype.SetAngularVelocity = function (b) {
	  void 0 === b && (b = 0);
	  this.m_type != u.b2_staticBody && (this.m_angularVelocity = b);
	};
	u.prototype.GetAngularVelocity = function () {
	  return this.m_angularVelocity;
	};
	u.prototype.GetDefinition = function () {
	  var b = new H();
	  b.type = this.GetType();
	  b.allowSleep = (this.m_flags & u.e_allowSleepFlag) == u.e_allowSleepFlag;
	  b.angle = this.GetAngle();
	  b.angularDamping = this.m_angularDamping;
	  b.angularVelocity = this.m_angularVelocity;
	  b.fixedRotation = (this.m_flags & u.e_fixedRotationFlag) == u.e_fixedRotationFlag;
	  b.bullet = (this.m_flags & u.e_bulletFlag) == u.e_bulletFlag;
	  b.awake = (this.m_flags & u.e_awakeFlag) == u.e_awakeFlag;
	  b.linearDamping = this.m_linearDamping;
	  b.linearVelocity.SetV(this.GetLinearVelocity());
	  b.position = this.GetPosition();
	  b.userData = this.GetUserData();
	  return b;
	};
	u.prototype.ApplyForce = function (b, c) {
	  this.m_type == u.b2_dynamicBody && (!1 == this.IsAwake() && this.SetAwake(!0), this.m_force.x += b.x, this.m_force.y += b.y, this.m_torque += (c.x - this.m_sweep.c.x) * b.y - (c.y - this.m_sweep.c.y) * b.x);
	};
	u.prototype.ApplyTorque = function (b) {
	  void 0 === b && (b = 0);
	  this.m_type == u.b2_dynamicBody && (!1 == this.IsAwake() && this.SetAwake(!0), this.m_torque += b);
	};
	u.prototype.ApplyImpulse = function (b, c) {
	  this.m_type == u.b2_dynamicBody && (!1 == this.IsAwake() && this.SetAwake(!0), this.m_linearVelocity.x += this.m_invMass * b.x, this.m_linearVelocity.y += this.m_invMass * b.y, this.m_angularVelocity += this.m_invI * ((c.x - this.m_sweep.c.x) * b.y - (c.y - this.m_sweep.c.y) * b.x));
	};
	u.prototype.Split = function (c) {
	  for (var d = this.GetLinearVelocity().Copy(), e = this.GetAngularVelocity(), f = this.GetWorldCenter(), j = this.m_world.CreateBody(this.GetDefinition()), g, t = this.m_fixtureList; t;) if (c(t)) {
		var z = t.m_next;
		g ? g.m_next = z : this.m_fixtureList = z;
		this.m_fixtureCount--;
		t.m_next = j.m_fixtureList;
		j.m_fixtureList = t;
		j.m_fixtureCount++;
		t.m_body = j;
		t = z;
	  } else g = t, t = t.m_next;
	  this.ResetMassData();
	  j.ResetMassData();
	  g = this.GetWorldCenter();
	  c = j.GetWorldCenter();
	  g = b.AddVV(d, b.CrossFV(e, b.SubtractVV(g, f)));
	  d = b.AddVV(d, b.CrossFV(e, b.SubtractVV(c, f)));
	  this.SetLinearVelocity(g);
	  j.SetLinearVelocity(d);
	  this.SetAngularVelocity(e);
	  j.SetAngularVelocity(e);
	  this.SynchronizeFixtures();
	  j.SynchronizeFixtures();
	  return j;
	};
	u.prototype.Merge = function (b) {
	  var c;
	  for (c = b.m_fixtureList; c;) {
		var d = c.m_next;
		b.m_fixtureCount--;
		c.m_next = this.m_fixtureList;
		this.m_fixtureList = c;
		this.m_fixtureCount++;
		c.m_body = f;
		c = d;
	  }
	  e.m_fixtureCount = 0;
	  var e = this,
		f = b;
	  e.GetWorldCenter();
	  f.GetWorldCenter();
	  e.GetLinearVelocity().Copy();
	  f.GetLinearVelocity().Copy();
	  e.GetAngularVelocity();
	  f.GetAngularVelocity();
	  e.ResetMassData();
	  this.SynchronizeFixtures();
	};
	u.prototype.GetMass = function () {
	  return this.m_mass;
	};
	u.prototype.GetInertia = function () {
	  return this.m_I;
	};
	u.prototype.GetMassData = function (b) {
	  b.mass = this.m_mass;
	  b.I = this.m_I;
	  b.center.SetV(this.m_sweep.localCenter);
	};
	u.prototype.SetMassData = function (c) {
	  j.b2Assert(!1 == this.m_world.IsLocked());
	  if (!0 != this.m_world.IsLocked() && this.m_type == u.b2_dynamicBody) {
		this.m_invI = this.m_I = this.m_invMass = 0;
		this.m_mass = c.mass;
		0 >= this.m_mass && (this.m_mass = 1);
		this.m_invMass = 1 / this.m_mass;
		0 < c.I && 0 == (this.m_flags & u.e_fixedRotationFlag) && (this.m_I = c.I - this.m_mass * (c.center.x * c.center.x + c.center.y * c.center.y), this.m_invI = 1 / this.m_I);
		var d = this.m_sweep.c.Copy();
		this.m_sweep.localCenter.SetV(c.center);
		this.m_sweep.c0.SetV(b.MulX(this.m_xf, this.m_sweep.localCenter));
		this.m_sweep.c.SetV(this.m_sweep.c0);
		this.m_linearVelocity.x += this.m_angularVelocity * -(this.m_sweep.c.y - d.y);
		this.m_linearVelocity.y += this.m_angularVelocity * +(this.m_sweep.c.x - d.x);
	  }
	};
	u.prototype.ResetMassData = function () {
	  this.m_invI = this.m_I = this.m_invMass = this.m_mass = 0;
	  this.m_sweep.localCenter.SetZero();
	  if (!(this.m_type == u.b2_staticBody || this.m_type == u.b2_kinematicBody)) {
		for (var c = e.Make(0, 0), d = this.m_fixtureList; d; d = d.m_next) if (0 != d.m_density) {
		  var f = d.GetMassData();
		  this.m_mass += f.mass;
		  c.x += f.center.x * f.mass;
		  c.y += f.center.y * f.mass;
		  this.m_I += f.I;
		}
		0 < this.m_mass ? (this.m_invMass = 1 / this.m_mass, c.x *= this.m_invMass, c.y *= this.m_invMass) : this.m_invMass = this.m_mass = 1;
		0 < this.m_I && 0 == (this.m_flags & u.e_fixedRotationFlag) ? (this.m_I -= this.m_mass * (c.x * c.x + c.y * c.y), this.m_I *= this.m_inertiaScale, j.b2Assert(0 < this.m_I), this.m_invI = 1 / this.m_I) : this.m_invI = this.m_I = 0;
		d = this.m_sweep.c.Copy();
		this.m_sweep.localCenter.SetV(c);
		this.m_sweep.c0.SetV(b.MulX(this.m_xf, this.m_sweep.localCenter));
		this.m_sweep.c.SetV(this.m_sweep.c0);
		this.m_linearVelocity.x += this.m_angularVelocity * -(this.m_sweep.c.y - d.y);
		this.m_linearVelocity.y += this.m_angularVelocity * +(this.m_sweep.c.x - d.x);
	  }
	};
	u.prototype.GetWorldPoint = function (b) {
	  var c = this.m_xf.R;
	  b = new e(c.col1.x * b.x + c.col2.x * b.y, c.col1.y * b.x + c.col2.y * b.y);
	  b.x += this.m_xf.position.x;
	  b.y += this.m_xf.position.y;
	  return b;
	};
	u.prototype.GetWorldVector = function (c) {
	  return b.MulMV(this.m_xf.R, c);
	};
	u.prototype.GetLocalPoint = function (c) {
	  return b.MulXT(this.m_xf, c);
	};
	u.prototype.GetLocalVector = function (c) {
	  return b.MulTMV(this.m_xf.R, c);
	};
	u.prototype.GetLinearVelocityFromWorldPoint = function (b) {
	  return new e(this.m_linearVelocity.x - this.m_angularVelocity * (b.y - this.m_sweep.c.y), this.m_linearVelocity.y + this.m_angularVelocity * (b.x - this.m_sweep.c.x));
	};
	u.prototype.GetLinearVelocityFromLocalPoint = function (b) {
	  var c = this.m_xf.R;
	  b = new e(c.col1.x * b.x + c.col2.x * b.y, c.col1.y * b.x + c.col2.y * b.y);
	  b.x += this.m_xf.position.x;
	  b.y += this.m_xf.position.y;
	  return new e(this.m_linearVelocity.x - this.m_angularVelocity * (b.y - this.m_sweep.c.y), this.m_linearVelocity.y + this.m_angularVelocity * (b.x - this.m_sweep.c.x));
	};
	u.prototype.GetLinearDamping = function () {
	  return this.m_linearDamping;
	};
	u.prototype.SetLinearDamping = function (b) {
	  void 0 === b && (b = 0);
	  this.m_linearDamping = b;
	};
	u.prototype.GetAngularDamping = function () {
	  return this.m_angularDamping;
	};
	u.prototype.SetAngularDamping = function (b) {
	  void 0 === b && (b = 0);
	  this.m_angularDamping = b;
	};
	u.prototype.SetType = function (b) {
	  void 0 === b && (b = 0);
	  if (this.m_type != b) {
		this.m_type = b;
		this.ResetMassData();
		this.m_type == u.b2_staticBody && (this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0);
		this.SetAwake(!0);
		this.m_force.SetZero();
		this.m_torque = 0;
		for (b = this.m_contactList; b; b = b.next) b.contact.FlagForFiltering();
	  }
	};
	u.prototype.GetType = function () {
	  return this.m_type;
	};
	u.prototype.SetBullet = function (b) {
	  this.m_flags = b ? this.m_flags | u.e_bulletFlag : this.m_flags & ~u.e_bulletFlag;
	};
	u.prototype.IsBullet = function () {
	  return (this.m_flags & u.e_bulletFlag) == u.e_bulletFlag;
	};
	u.prototype.SetSleepingAllowed = function (b) {
	  b ? this.m_flags |= u.e_allowSleepFlag : (this.m_flags &= ~u.e_allowSleepFlag, this.SetAwake(!0));
	};
	u.prototype.SetAwake = function (b) {
	  b ? (this.m_flags |= u.e_awakeFlag, this.m_sleepTime = 0) : (this.m_flags &= ~u.e_awakeFlag, this.m_sleepTime = 0, this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0, this.m_force.SetZero(), this.m_torque = 0);
	};
	u.prototype.IsAwake = function () {
	  return (this.m_flags & u.e_awakeFlag) == u.e_awakeFlag;
	};
	u.prototype.SetFixedRotation = function (b) {
	  this.m_flags = b ? this.m_flags | u.e_fixedRotationFlag : this.m_flags & ~u.e_fixedRotationFlag;
	  this.ResetMassData();
	};
	u.prototype.IsFixedRotation = function () {
	  return (this.m_flags & u.e_fixedRotationFlag) == u.e_fixedRotationFlag;
	};
	u.prototype.SetActive = function (b) {
	  if (b != this.IsActive()) {
		var c;
		if (b) {
		  this.m_flags |= u.e_activeFlag;
		  b = this.m_world.m_contactManager.m_broadPhase;
		  for (c = this.m_fixtureList; c; c = c.m_next) c.CreateProxy(b, this.m_xf);
		} else {
		  this.m_flags &= ~u.e_activeFlag;
		  b = this.m_world.m_contactManager.m_broadPhase;
		  for (c = this.m_fixtureList; c; c = c.m_next) c.DestroyProxy(b);
		  for (b = this.m_contactList; b;) c = b, b = b.next, this.m_world.m_contactManager.Destroy(c.contact);
		  this.m_contactList = null;
		}
	  }
	};
	u.prototype.IsActive = function () {
	  return (this.m_flags & u.e_activeFlag) == u.e_activeFlag;
	};
	u.prototype.IsSleepingAllowed = function () {
	  return (this.m_flags & u.e_allowSleepFlag) == u.e_allowSleepFlag;
	};
	u.prototype.GetFixtureList = function () {
	  return this.m_fixtureList;
	};
	u.prototype.GetJointList = function () {
	  return this.m_jointList;
	};
	u.prototype.GetControllerList = function () {
	  return this.m_controllerList;
	};
	u.prototype.GetContactList = function () {
	  return this.m_contactList;
	};
	u.prototype.GetNext = function () {
	  return this.m_next;
	};
	u.prototype.GetUserData = function () {
	  return this.m_userData;
	};
	u.prototype.SetUserData = function (b) {
	  this.m_userData = b;
	};
	u.prototype.GetWorld = function () {
	  return this.m_world;
	};
	u.prototype.b2Body = function (b, c) {
	  this.m_flags = 0;
	  b.bullet && (this.m_flags |= u.e_bulletFlag);
	  b.fixedRotation && (this.m_flags |= u.e_fixedRotationFlag);
	  b.allowSleep && (this.m_flags |= u.e_allowSleepFlag);
	  b.awake && (this.m_flags |= u.e_awakeFlag);
	  b.active && (this.m_flags |= u.e_activeFlag);
	  this.m_world = c;
	  this.m_xf.position.SetV(b.position);
	  this.m_xf.R.Set(b.angle);
	  this.m_sweep.localCenter.SetZero();
	  this.m_sweep.t0 = 1;
	  this.m_sweep.a0 = this.m_sweep.a = b.angle;
	  var d = this.m_xf.R,
		e = this.m_sweep.localCenter;
	  this.m_sweep.c.x = d.col1.x * e.x + d.col2.x * e.y;
	  this.m_sweep.c.y = d.col1.y * e.x + d.col2.y * e.y;
	  this.m_sweep.c.x += this.m_xf.position.x;
	  this.m_sweep.c.y += this.m_xf.position.y;
	  this.m_sweep.c0.SetV(this.m_sweep.c);
	  this.m_contactList = this.m_controllerList = this.m_jointList = null;
	  this.m_controllerCount = 0;
	  this.m_next = this.m_prev = null;
	  this.m_linearVelocity.SetV(b.linearVelocity);
	  this.m_angularVelocity = b.angularVelocity;
	  this.m_linearDamping = b.linearDamping;
	  this.m_angularDamping = b.angularDamping;
	  this.m_force.Set(0, 0);
	  this.m_sleepTime = this.m_torque = 0;
	  this.m_type = b.type;
	  this.m_invMass = this.m_type == u.b2_dynamicBody ? this.m_mass = 1 : this.m_mass = 0;
	  this.m_invI = this.m_I = 0;
	  this.m_inertiaScale = b.inertiaScale;
	  this.m_userData = b.userData;
	  this.m_fixtureList = null;
	  this.m_fixtureCount = 0;
	};
	u.prototype.SynchronizeFixtures = function () {
	  var b = u.s_xf1;
	  b.R.Set(this.m_sweep.a0);
	  var c = b.R,
		d = this.m_sweep.localCenter;
	  b.position.x = this.m_sweep.c0.x - (c.col1.x * d.x + c.col2.x * d.y);
	  b.position.y = this.m_sweep.c0.y - (c.col1.y * d.x + c.col2.y * d.y);
	  d = this.m_world.m_contactManager.m_broadPhase;
	  for (c = this.m_fixtureList; c; c = c.m_next) c.Synchronize(d, b, this.m_xf);
	};
	u.prototype.SynchronizeTransform = function () {
	  this.m_xf.R.Set(this.m_sweep.a);
	  var b = this.m_xf.R,
		c = this.m_sweep.localCenter;
	  this.m_xf.position.x = this.m_sweep.c.x - (b.col1.x * c.x + b.col2.x * c.y);
	  this.m_xf.position.y = this.m_sweep.c.y - (b.col1.y * c.x + b.col2.y * c.y);
	};
	u.prototype.ShouldCollide = function (b) {
	  if (this.m_type != u.b2_dynamicBody && b.m_type != u.b2_dynamicBody) return !1;
	  for (var c = this.m_jointList; c; c = c.next) if (c.other == b && !1 == c.joint.m_collideConnected) return !1;
	  return !0;
	};
	u.prototype.Advance = function (b) {
	  void 0 === b && (b = 0);
	  this.m_sweep.Advance(b);
	  this.m_sweep.c.SetV(this.m_sweep.c0);
	  this.m_sweep.a = this.m_sweep.a0;
	  this.SynchronizeTransform();
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2Body.s_xf1 = new d();
	  Box2D.Dynamics.b2Body.e_islandFlag = 1;
	  Box2D.Dynamics.b2Body.e_awakeFlag = 2;
	  Box2D.Dynamics.b2Body.e_allowSleepFlag = 4;
	  Box2D.Dynamics.b2Body.e_bulletFlag = 8;
	  Box2D.Dynamics.b2Body.e_fixedRotationFlag = 16;
	  Box2D.Dynamics.b2Body.e_activeFlag = 32;
	  Box2D.Dynamics.b2Body.b2_staticBody = 0;
	  Box2D.Dynamics.b2Body.b2_kinematicBody = 1;
	  Box2D.Dynamics.b2Body.b2_dynamicBody = 2;
	});
	H.b2BodyDef = function () {
	  this.position = new e();
	  this.linearVelocity = new e();
	};
	H.prototype.b2BodyDef = function () {
	  this.userData = null;
	  this.position.Set(0, 0);
	  this.angle = 0;
	  this.linearVelocity.Set(0, 0);
	  this.angularDamping = this.linearDamping = this.angularVelocity = 0;
	  this.awake = this.allowSleep = !0;
	  this.bullet = this.fixedRotation = !1;
	  this.type = u.b2_staticBody;
	  this.active = !0;
	  this.inertiaScale = 1;
	};
	M.b2ContactFilter = function () {};
	M.prototype.ShouldCollide = function (b, c) {
	  var d = b.GetFilterData(),
		e = c.GetFilterData();
	  return d.groupIndex == e.groupIndex && 0 != d.groupIndex ? 0 < d.groupIndex : 0 != (d.maskBits & e.categoryBits) && 0 != (d.categoryBits & e.maskBits);
	};
	M.prototype.RayCollide = function (b, c) {
	  return !b ? !0 : this.ShouldCollide(b instanceof R ? b : null, c);
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2ContactFilter.b2_defaultFilter = new M();
	});
	N.b2ContactImpulse = function () {
	  this.normalImpulses = new Vector_a2j_Number(j.b2_maxManifoldPoints);
	  this.tangentImpulses = new Vector_a2j_Number(j.b2_maxManifoldPoints);
	};
	P.b2ContactListener = function () {};
	P.prototype.BeginContact = function () {};
	P.prototype.EndContact = function () {};
	P.prototype.PreSolve = function () {};
	P.prototype.PostSolve = function () {};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2ContactListener.b2_defaultListener = new P();
	});
	S.b2ContactManager = function () {};
	S.prototype.b2ContactManager = function () {
	  this.m_world = null;
	  this.m_contactCount = 0;
	  this.m_contactFilter = M.b2_defaultFilter;
	  this.m_contactListener = P.b2_defaultListener;
	  this.m_contactFactory = new E(this.m_allocator);
	  this.m_broadPhase = new g();
	};
	S.prototype.AddPair = function (b, c) {
	  var d = b instanceof R ? b : null,
		e = c instanceof R ? c : null,
		f = d.GetBody(),
		j = e.GetBody();
	  if (f != j) {
		for (var g = j.GetContactList(); g;) {
		  if (g.other == f) {
			var t = g.contact.GetFixtureA(),
			  z = g.contact.GetFixtureB();
			if (t == d && z == e || t == e && z == d) return;
		  }
		  g = g.next;
		}
		!1 != j.ShouldCollide(f) && !1 != this.m_contactFilter.ShouldCollide(d, e) && (g = this.m_contactFactory.Create(d, e), d = g.GetFixtureA(), e = g.GetFixtureB(), f = d.m_body, j = e.m_body, g.m_prev = null, g.m_next = this.m_world.m_contactList, null != this.m_world.m_contactList && (this.m_world.m_contactList.m_prev = g), this.m_world.m_contactList = g, g.m_nodeA.contact = g, g.m_nodeA.other = j, g.m_nodeA.prev = null, g.m_nodeA.next = f.m_contactList, null != f.m_contactList && (f.m_contactList.prev = g.m_nodeA), f.m_contactList = g.m_nodeA, g.m_nodeB.contact = g, g.m_nodeB.other = f, g.m_nodeB.prev = null, g.m_nodeB.next = j.m_contactList, null != j.m_contactList && (j.m_contactList.prev = g.m_nodeB), j.m_contactList = g.m_nodeB, ++this.m_world.m_contactCount);
	  }
	};
	S.prototype.FindNewContacts = function () {
	  this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this, this.AddPair));
	};
	S.prototype.Destroy = function (b) {
	  var c = b.GetFixtureA(),
		d = b.GetFixtureB(),
		c = c.GetBody(),
		d = d.GetBody();
	  b.IsTouching() && this.m_contactListener.EndContact(b);
	  b.m_prev && (b.m_prev.m_next = b.m_next);
	  b.m_next && (b.m_next.m_prev = b.m_prev);
	  b == this.m_world.m_contactList && (this.m_world.m_contactList = b.m_next);
	  b.m_nodeA.prev && (b.m_nodeA.prev.next = b.m_nodeA.next);
	  b.m_nodeA.next && (b.m_nodeA.next.prev = b.m_nodeA.prev);
	  b.m_nodeA == c.m_contactList && (c.m_contactList = b.m_nodeA.next);
	  b.m_nodeB.prev && (b.m_nodeB.prev.next = b.m_nodeB.next);
	  b.m_nodeB.next && (b.m_nodeB.next.prev = b.m_nodeB.prev);
	  b.m_nodeB == d.m_contactList && (d.m_contactList = b.m_nodeB.next);
	  this.m_contactFactory.Destroy(b);
	  --this.m_contactCount;
	};
	S.prototype.Collide = function () {
	  for (var b = this.m_world.m_contactList; b;) {
		var c = b.GetFixtureA(),
		  d = b.GetFixtureB(),
		  e = c.GetBody(),
		  f = d.GetBody();
		if (!1 == e.IsAwake() && !1 == f.IsAwake()) b = b.GetNext();else {
		  if (b.m_flags & I.e_filterFlag) {
			if (!1 == f.ShouldCollide(e)) {
			  c = b;
			  b = c.GetNext();
			  this.Destroy(c);
			  continue;
			}
			if (!1 == this.m_contactFilter.ShouldCollide(c, d)) {
			  c = b;
			  b = c.GetNext();
			  this.Destroy(c);
			  continue;
			}
			b.m_flags &= ~I.e_filterFlag;
		  }
		  !1 == this.m_broadPhase.TestOverlap(c.m_proxy, d.m_proxy) ? (c = b, b = c.GetNext(), this.Destroy(c)) : (b.Update(this.m_contactListener), b = b.GetNext());
		}
	  }
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2ContactManager.s_evalCP = new m();
	});
	K.b2DebugDraw = function () {};
	K.prototype.b2DebugDraw = function () {};
	K.prototype.SetFlags = function () {};
	K.prototype.GetFlags = function () {};
	K.prototype.AppendFlags = function () {};
	K.prototype.ClearFlags = function () {};
	K.prototype.SetSprite = function () {};
	K.prototype.GetSprite = function () {};
	K.prototype.SetDrawScale = function () {};
	K.prototype.GetDrawScale = function () {};
	K.prototype.SetLineThickness = function () {};
	K.prototype.GetLineThickness = function () {};
	K.prototype.SetAlpha = function () {};
	K.prototype.GetAlpha = function () {};
	K.prototype.SetFillAlpha = function () {};
	K.prototype.GetFillAlpha = function () {};
	K.prototype.SetXFormScale = function () {};
	K.prototype.GetXFormScale = function () {};
	K.prototype.DrawPolygon = function () {};
	K.prototype.DrawSolidPolygon = function () {};
	K.prototype.DrawCircle = function () {};
	K.prototype.DrawSolidCircle = function () {};
	K.prototype.DrawSegment = function () {};
	K.prototype.DrawTransform = function () {};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2DebugDraw.e_shapeBit = 1;
	  Box2D.Dynamics.b2DebugDraw.e_jointBit = 2;
	  Box2D.Dynamics.b2DebugDraw.e_aabbBit = 4;
	  Box2D.Dynamics.b2DebugDraw.e_pairBit = 8;
	  Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit = 16;
	  Box2D.Dynamics.b2DebugDraw.e_controllerBit = 32;
	});
	ha.b2DestructionListener = function () {};
	ha.prototype.SayGoodbyeJoint = function () {};
	ha.prototype.SayGoodbyeFixture = function () {};
	Q.b2FilterData = function () {
	  this.categoryBits = 1;
	  this.maskBits = 65535;
	  this.groupIndex = 0;
	};
	Q.prototype.Copy = function () {
	  var b = new Q();
	  b.categoryBits = this.categoryBits;
	  b.maskBits = this.maskBits;
	  b.groupIndex = this.groupIndex;
	  return b;
	};
	R.b2Fixture = function () {
	  this.m_filter = new Q();
	};
	R.prototype.GetType = function () {
	  return this.m_shape.GetType();
	};
	R.prototype.GetShape = function () {
	  return this.m_shape;
	};
	R.prototype.SetSensor = function (b) {
	  if (this.m_isSensor != b && (this.m_isSensor = b, null != this.m_body)) for (b = this.m_body.GetContactList(); b;) {
		var c = b.contact,
		  d = c.GetFixtureA(),
		  e = c.GetFixtureB();
		if (d == this || e == this) c.SetSensor(d.IsSensor() || e.IsSensor());
		b = b.next;
	  }
	};
	R.prototype.IsSensor = function () {
	  return this.m_isSensor;
	};
	R.prototype.SetFilterData = function (b) {
	  this.m_filter = b.Copy();
	  if (!this.m_body) for (b = this.m_body.GetContactList(); b;) {
		var c = b.contact,
		  d = c.GetFixtureA(),
		  e = c.GetFixtureB();
		(d == this || e == this) && c.FlagForFiltering();
		b = b.next;
	  }
	};
	R.prototype.GetFilterData = function () {
	  return this.m_filter.Copy();
	};
	R.prototype.GetBody = function () {
	  return this.m_body;
	};
	R.prototype.GetNext = function () {
	  return this.m_next;
	};
	R.prototype.GetUserData = function () {
	  return this.m_userData;
	};
	R.prototype.SetUserData = function (b) {
	  this.m_userData = b;
	};
	R.prototype.TestPoint = function (b) {
	  return this.m_shape.TestPoint(this.m_body.GetTransform(), b);
	};
	R.prototype.RayCast = function (b, c) {
	  return this.m_shape.RayCast(b, c, this.m_body.GetTransform());
	};
	R.prototype.GetMassData = function (b) {
	  void 0 === b && (b = null);
	  null == b && (b = new D());
	  this.m_shape.ComputeMass(b, this.m_density);
	  return b;
	};
	R.prototype.SetDensity = function (b) {
	  void 0 === b && (b = 0);
	  this.m_density = b;
	};
	R.prototype.GetDensity = function () {
	  return this.m_density;
	};
	R.prototype.GetFriction = function () {
	  return this.m_friction;
	};
	R.prototype.SetFriction = function (b) {
	  void 0 === b && (b = 0);
	  this.m_friction = b;
	};
	R.prototype.GetRestitution = function () {
	  return this.m_restitution;
	};
	R.prototype.SetRestitution = function (b) {
	  void 0 === b && (b = 0);
	  this.m_restitution = b;
	};
	R.prototype.GetAABB = function () {
	  return this.m_aabb;
	};
	R.prototype.b2Fixture = function () {
	  this.m_aabb = new n();
	  this.m_shape = this.m_next = this.m_body = this.m_userData = null;
	  this.m_restitution = this.m_friction = this.m_density = 0;
	};
	R.prototype.Create = function (b, c, d) {
	  this.m_userData = d.userData;
	  this.m_friction = d.friction;
	  this.m_restitution = d.restitution;
	  this.m_body = b;
	  this.m_next = null;
	  this.m_filter = d.filter.Copy();
	  this.m_isSensor = d.isSensor;
	  this.m_shape = d.shape.Copy();
	  this.m_density = d.density;
	};
	R.prototype.Destroy = function () {
	  this.m_shape = null;
	};
	R.prototype.CreateProxy = function (b, c) {
	  this.m_shape.ComputeAABB(this.m_aabb, c);
	  this.m_proxy = b.CreateProxy(this.m_aabb, this);
	};
	R.prototype.DestroyProxy = function (b) {
	  null != this.m_proxy && (b.DestroyProxy(this.m_proxy), this.m_proxy = null);
	};
	R.prototype.Synchronize = function (c, d, e) {
	  if (this.m_proxy) {
		var f = new n(),
		  j = new n();
		this.m_shape.ComputeAABB(f, d);
		this.m_shape.ComputeAABB(j, e);
		this.m_aabb.Combine(f, j);
		d = b.SubtractVV(e.position, d.position);
		c.MoveProxy(this.m_proxy, this.m_aabb, d);
	  }
	};
	ca.b2FixtureDef = function () {
	  this.filter = new Q();
	};
	ca.prototype.b2FixtureDef = function () {
	  this.userData = this.shape = null;
	  this.friction = 0.2;
	  this.density = this.restitution = 0;
	  this.filter.categoryBits = 1;
	  this.filter.maskBits = 65535;
	  this.filter.groupIndex = 0;
	  this.isSensor = !1;
	};
	W.b2Island = function () {};
	W.prototype.b2Island = function () {
	  this.m_bodies = new Vector();
	  this.m_contacts = new Vector();
	  this.m_joints = new Vector();
	};
	W.prototype.Initialize = function (b, c, d, e, f, j) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  var g = 0;
	  this.m_bodyCapacity = b;
	  this.m_contactCapacity = c;
	  this.m_jointCapacity = d;
	  this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
	  this.m_allocator = e;
	  this.m_listener = f;
	  this.m_contactSolver = j;
	  for (g = this.m_bodies.length; g < b; g++) this.m_bodies[g] = null;
	  for (g = this.m_contacts.length; g < c; g++) this.m_contacts[g] = null;
	  for (g = this.m_joints.length; g < d; g++) this.m_joints[g] = null;
	};
	W.prototype.Clear = function () {
	  this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
	};
	W.prototype.Solve = function (c, d, e) {
	  for (var f = 0, g = 0, t, f = 0; f < this.m_bodyCount; ++f) g = this.m_bodies[f], g.GetType() == u.b2_dynamicBody && (g.m_linearVelocity.x += c.dt * (d.x + g.m_invMass * g.m_force.x), g.m_linearVelocity.y += c.dt * (d.y + g.m_invMass * g.m_force.y), g.m_angularVelocity += c.dt * g.m_invI * g.m_torque, g.m_linearVelocity.Multiply(b.Clamp(1 - c.dt * g.m_linearDamping, 0, 1)), g.m_angularVelocity *= b.Clamp(1 - c.dt * g.m_angularDamping, 0, 1));
	  this.m_contactSolver.Initialize(c, this.m_contacts, this.m_contactCount, this.m_allocator);
	  d = this.m_contactSolver;
	  d.InitVelocityConstraints(c);
	  for (f = 0; f < this.m_jointCount; ++f) t = this.m_joints[f], t.InitVelocityConstraints(c);
	  for (f = 0; f < c.velocityIterations; ++f) {
		for (g = 0; g < this.m_jointCount; ++g) t = this.m_joints[g], t.SolveVelocityConstraints(c);
		d.SolveVelocityConstraints();
	  }
	  for (f = 0; f < this.m_jointCount; ++f) t = this.m_joints[f], t.FinalizeVelocityConstraints();
	  d.FinalizeVelocityConstraints();
	  for (f = 0; f < this.m_bodyCount; ++f) if (g = this.m_bodies[f], g.GetType() != u.b2_staticBody) {
		var z = c.dt * g.m_linearVelocity.x,
		  E = c.dt * g.m_linearVelocity.y;
		z * z + E * E > j.b2_maxTranslationSquared && (g.m_linearVelocity.Normalize(), g.m_linearVelocity.x *= j.b2_maxTranslation * c.inv_dt, g.m_linearVelocity.y *= j.b2_maxTranslation * c.inv_dt);
		z = c.dt * g.m_angularVelocity;
		z * z > j.b2_maxRotationSquared && (g.m_angularVelocity = 0 > g.m_angularVelocity ? -j.b2_maxRotation * c.inv_dt : j.b2_maxRotation * c.inv_dt);
		g.m_sweep.c0.SetV(g.m_sweep.c);
		g.m_sweep.a0 = g.m_sweep.a;
		g.m_sweep.c.x += c.dt * g.m_linearVelocity.x;
		g.m_sweep.c.y += c.dt * g.m_linearVelocity.y;
		g.m_sweep.a += c.dt * g.m_angularVelocity;
		g.SynchronizeTransform();
	  }
	  for (f = 0; f < c.positionIterations; ++f) {
		z = d.SolvePositionConstraints(j.b2_contactBaumgarte);
		E = !0;
		for (g = 0; g < this.m_jointCount; ++g) t = this.m_joints[g], t = t.SolvePositionConstraints(j.b2_contactBaumgarte), E = E && t;
		if (z && E) break;
	  }
	  this.Report(d.m_constraints);
	  if (e) {
		e = Number.MAX_VALUE;
		d = j.b2_linearSleepTolerance * j.b2_linearSleepTolerance;
		z = j.b2_angularSleepTolerance * j.b2_angularSleepTolerance;
		for (f = 0; f < this.m_bodyCount; ++f) g = this.m_bodies[f], g.GetType() != u.b2_staticBody && (0 == (g.m_flags & u.e_allowSleepFlag) && (e = g.m_sleepTime = 0), 0 == (g.m_flags & u.e_allowSleepFlag) || g.m_angularVelocity * g.m_angularVelocity > z || b.Dot(g.m_linearVelocity, g.m_linearVelocity) > d ? e = g.m_sleepTime = 0 : (g.m_sleepTime += c.dt, e = b.Min(e, g.m_sleepTime)));
		if (e >= j.b2_timeToSleep) for (f = 0; f < this.m_bodyCount; ++f) g = this.m_bodies[f], g.SetAwake(!1);
	  }
	};
	W.prototype.SolveTOI = function (b) {
	  var c = 0,
		d = 0;
	  this.m_contactSolver.Initialize(b, this.m_contacts, this.m_contactCount, this.m_allocator);
	  for (var e = this.m_contactSolver, c = 0; c < this.m_jointCount; ++c) this.m_joints[c].InitVelocityConstraints(b);
	  for (c = 0; c < b.velocityIterations; ++c) {
		e.SolveVelocityConstraints();
		for (d = 0; d < this.m_jointCount; ++d) this.m_joints[d].SolveVelocityConstraints(b);
	  }
	  for (c = 0; c < this.m_bodyCount; ++c) if (d = this.m_bodies[c], d.GetType() != u.b2_staticBody) {
		var f = b.dt * d.m_linearVelocity.x,
		  g = b.dt * d.m_linearVelocity.y;
		f * f + g * g > j.b2_maxTranslationSquared && (d.m_linearVelocity.Normalize(), d.m_linearVelocity.x *= j.b2_maxTranslation * b.inv_dt, d.m_linearVelocity.y *= j.b2_maxTranslation * b.inv_dt);
		f = b.dt * d.m_angularVelocity;
		f * f > j.b2_maxRotationSquared && (d.m_angularVelocity = 0 > d.m_angularVelocity ? -j.b2_maxRotation * b.inv_dt : j.b2_maxRotation * b.inv_dt);
		d.m_sweep.c0.SetV(d.m_sweep.c);
		d.m_sweep.a0 = d.m_sweep.a;
		d.m_sweep.c.x += b.dt * d.m_linearVelocity.x;
		d.m_sweep.c.y += b.dt * d.m_linearVelocity.y;
		d.m_sweep.a += b.dt * d.m_angularVelocity;
		d.SynchronizeTransform();
	  }
	  for (c = 0; c < b.positionIterations; ++c) {
		f = e.SolvePositionConstraints(0.75);
		g = !0;
		for (d = 0; d < this.m_jointCount; ++d) var t = this.m_joints[d].SolvePositionConstraints(j.b2_contactBaumgarte), g = g && t;
		if (f && g) break;
	  }
	  this.Report(e.m_constraints);
	};
	W.prototype.Report = function (b) {
	  if (null != this.m_listener) for (var c = 0; c < this.m_contactCount; ++c) {
		for (var d = this.m_contacts[c], e = b[c], f = 0; f < e.pointCount; ++f) W.s_impulse.normalImpulses[f] = e.points[f].normalImpulse, W.s_impulse.tangentImpulses[f] = e.points[f].tangentImpulse;
		this.m_listener.PostSolve(d, W.s_impulse);
	  }
	};
	W.prototype.AddBody = function (b) {
	  b.m_islandIndex = this.m_bodyCount;
	  this.m_bodies[this.m_bodyCount++] = b;
	};
	W.prototype.AddContact = function (b) {
	  this.m_contacts[this.m_contactCount++] = b;
	};
	W.prototype.AddJoint = function (b) {
	  this.m_joints[this.m_jointCount++] = b;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2Island.s_impulse = new N();
	});
	t.b2TimeStep = function () {};
	t.prototype.Set = function (b) {
	  this.dt = b.dt;
	  this.inv_dt = b.inv_dt;
	  this.positionIterations = b.positionIterations;
	  this.velocityIterations = b.velocityIterations;
	  this.warmStarting = b.warmStarting;
	};
	z.b2World = function () {
	  this.s_stack = new Vector();
	  this.m_contactManager = new S();
	  this.m_contactSolver = new J();
	  this.m_island = new W();
	};
	z.prototype.b2World = function (b, c) {
	  this.m_controllerList = this.m_jointList = this.m_contactList = this.m_bodyList = this.m_debugDraw = this.m_destructionListener = null;
	  this.m_controllerCount = this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
	  z.m_warmStarting = !0;
	  z.m_continuousPhysics = !0;
	  this.m_allowSleep = c;
	  this.m_gravity = b;
	  this.m_inv_dt0 = 0;
	  this.m_contactManager.m_world = this;
	  this.m_groundBody = this.CreateBody(new H());
	};
	z.prototype.SetDestructionListener = function (b) {
	  this.m_destructionListener = b;
	};
	z.prototype.SetContactFilter = function (b) {
	  this.m_contactManager.m_contactFilter = b;
	};
	z.prototype.SetContactListener = function (b) {
	  this.m_contactManager.m_contactListener = b;
	};
	z.prototype.SetDebugDraw = function (b) {
	  this.m_debugDraw = b;
	};
	z.prototype.SetBroadPhase = function (b) {
	  var c = this.m_contactManager.m_broadPhase;
	  this.m_contactManager.m_broadPhase = b;
	  for (var d = this.m_bodyList; d; d = d.m_next) for (var e = d.m_fixtureList; e; e = e.m_next) e.m_proxy = b.CreateProxy(c.GetFatAABB(e.m_proxy), e);
	};
	z.prototype.Validate = function () {
	  this.m_contactManager.m_broadPhase.Validate();
	};
	z.prototype.GetProxyCount = function () {
	  return this.m_contactManager.m_broadPhase.GetProxyCount();
	};
	z.prototype.CreateBody = function (b) {
	  if (!0 == this.IsLocked()) return null;
	  b = new u(b, this);
	  b.m_prev = null;
	  if (b.m_next = this.m_bodyList) this.m_bodyList.m_prev = b;
	  this.m_bodyList = b;
	  ++this.m_bodyCount;
	  return b;
	};
	z.prototype.DestroyBody = function (b) {
	  if (!0 != this.IsLocked()) {
		for (var c = b.m_jointList; c;) {
		  var d = c,
			c = c.next;
		  this.m_destructionListener && this.m_destructionListener.SayGoodbyeJoint(d.joint);
		  this.DestroyJoint(d.joint);
		}
		for (c = b.m_controllerList; c;) d = c, c = c.nextController, d.controller.RemoveBody(b);
		for (c = b.m_contactList; c;) d = c, c = c.next, this.m_contactManager.Destroy(d.contact);
		b.m_contactList = null;
		for (c = b.m_fixtureList; c;) d = c, c = c.m_next, this.m_destructionListener && this.m_destructionListener.SayGoodbyeFixture(d), d.DestroyProxy(this.m_contactManager.m_broadPhase), d.Destroy();
		b.m_fixtureList = null;
		b.m_fixtureCount = 0;
		b.m_prev && (b.m_prev.m_next = b.m_next);
		b.m_next && (b.m_next.m_prev = b.m_prev);
		b == this.m_bodyList && (this.m_bodyList = b.m_next);
		--this.m_bodyCount;
	  }
	};
	z.prototype.CreateJoint = function (b) {
	  var c = ba.Create(b, null);
	  c.m_prev = null;
	  if (c.m_next = this.m_jointList) this.m_jointList.m_prev = c;
	  this.m_jointList = c;
	  ++this.m_jointCount;
	  c.m_edgeA.joint = c;
	  c.m_edgeA.other = c.m_bodyB;
	  c.m_edgeA.prev = null;
	  if (c.m_edgeA.next = c.m_bodyA.m_jointList) c.m_bodyA.m_jointList.prev = c.m_edgeA;
	  c.m_bodyA.m_jointList = c.m_edgeA;
	  c.m_edgeB.joint = c;
	  c.m_edgeB.other = c.m_bodyA;
	  c.m_edgeB.prev = null;
	  if (c.m_edgeB.next = c.m_bodyB.m_jointList) c.m_bodyB.m_jointList.prev = c.m_edgeB;
	  c.m_bodyB.m_jointList = c.m_edgeB;
	  var d = b.bodyA,
		e = b.bodyB;
	  if (!1 == b.collideConnected) for (b = e.GetContactList(); b;) b.other == d && b.contact.FlagForFiltering(), b = b.next;
	  return c;
	};
	z.prototype.DestroyJoint = function (b) {
	  var c = b.m_collideConnected;
	  b.m_prev && (b.m_prev.m_next = b.m_next);
	  b.m_next && (b.m_next.m_prev = b.m_prev);
	  b == this.m_jointList && (this.m_jointList = b.m_next);
	  var d = b.m_bodyA,
		e = b.m_bodyB;
	  d.SetAwake(!0);
	  e.SetAwake(!0);
	  b.m_edgeA.prev && (b.m_edgeA.prev.next = b.m_edgeA.next);
	  b.m_edgeA.next && (b.m_edgeA.next.prev = b.m_edgeA.prev);
	  b.m_edgeA == d.m_jointList && (d.m_jointList = b.m_edgeA.next);
	  b.m_edgeA.prev = null;
	  b.m_edgeA.next = null;
	  b.m_edgeB.prev && (b.m_edgeB.prev.next = b.m_edgeB.next);
	  b.m_edgeB.next && (b.m_edgeB.next.prev = b.m_edgeB.prev);
	  b.m_edgeB == e.m_jointList && (e.m_jointList = b.m_edgeB.next);
	  b.m_edgeB.prev = null;
	  b.m_edgeB.next = null;
	  ba.Destroy(b, null);
	  --this.m_jointCount;
	  if (!1 == c) for (b = e.GetContactList(); b;) b.other == d && b.contact.FlagForFiltering(), b = b.next;
	};
	z.prototype.AddController = function (b) {
	  b.m_next = this.m_controllerList;
	  b.m_prev = null;
	  this.m_controllerList = b;
	  b.m_world = this;
	  this.m_controllerCount++;
	  return b;
	};
	z.prototype.RemoveController = function (b) {
	  b.m_prev && (b.m_prev.m_next = b.m_next);
	  b.m_next && (b.m_next.m_prev = b.m_prev);
	  this.m_controllerList == b && (this.m_controllerList = b.m_next);
	  this.m_controllerCount--;
	};
	z.prototype.CreateController = function (b) {
	  if (b.m_world != this) throw Error("Controller can only be a member of one world");
	  b.m_next = this.m_controllerList;
	  b.m_prev = null;
	  this.m_controllerList && (this.m_controllerList.m_prev = b);
	  this.m_controllerList = b;
	  ++this.m_controllerCount;
	  b.m_world = this;
	  return b;
	};
	z.prototype.DestroyController = function (b) {
	  b.Clear();
	  b.m_next && (b.m_next.m_prev = b.m_prev);
	  b.m_prev && (b.m_prev.m_next = b.m_next);
	  b == this.m_controllerList && (this.m_controllerList = b.m_next);
	  --this.m_controllerCount;
	};
	z.prototype.SetWarmStarting = function (b) {
	  z.m_warmStarting = b;
	};
	z.prototype.SetContinuousPhysics = function (b) {
	  z.m_continuousPhysics = b;
	};
	z.prototype.GetBodyCount = function () {
	  return this.m_bodyCount;
	};
	z.prototype.GetJointCount = function () {
	  return this.m_jointCount;
	};
	z.prototype.GetContactCount = function () {
	  return this.m_contactCount;
	};
	z.prototype.SetGravity = function (b) {
	  this.m_gravity = b;
	};
	z.prototype.GetGravity = function () {
	  return this.m_gravity;
	};
	z.prototype.GetGroundBody = function () {
	  return this.m_groundBody;
	};
	z.prototype.Step = function (b, c, d) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  void 0 === d && (d = 0);
	  this.m_flags & z.e_newFixture && (this.m_contactManager.FindNewContacts(), this.m_flags &= ~z.e_newFixture);
	  this.m_flags |= z.e_locked;
	  var e = z.s_timestep2;
	  e.dt = b;
	  e.velocityIterations = c;
	  e.positionIterations = d;
	  e.inv_dt = 0 < b ? 1 / b : 0;
	  e.dtRatio = this.m_inv_dt0 * b;
	  e.warmStarting = z.m_warmStarting;
	  this.m_contactManager.Collide();
	  0 < e.dt && this.Solve(e);
	  z.m_continuousPhysics && 0 < e.dt && this.SolveTOI(e);
	  0 < e.dt && (this.m_inv_dt0 = e.inv_dt);
	  this.m_flags &= ~z.e_locked;
	};
	z.prototype.ClearForces = function () {
	  for (var b = this.m_bodyList; b; b = b.m_next) b.m_force.SetZero(), b.m_torque = 0;
	};
	z.prototype.DrawDebugData = function () {
	  if (null != this.m_debugDraw) {
		this.m_debugDraw.m_sprite.graphics.clear();
		var b = this.m_debugDraw.GetFlags(),
		  c,
		  d,
		  g;
		new e();
		new e();
		new e();
		var j;
		new n();
		new n();
		new e();
		new e();
		new e();
		new e();
		var t = new f(0, 0, 0);
		if (b & K.e_shapeBit) for (c = this.m_bodyList; c; c = c.m_next) {
		  j = c.m_xf;
		  for (d = c.GetFixtureList(); d; d = d.m_next) g = d.GetShape(), !1 == c.IsActive() ? t.Set(0.5, 0.5, 0.3) : c.GetType() == u.b2_staticBody ? t.Set(0.5, 0.9, 0.5) : c.GetType() == u.b2_kinematicBody ? t.Set(0.5, 0.5, 0.9) : !1 == c.IsAwake() ? t.Set(0.6, 0.6, 0.6) : t.Set(0.9, 0.7, 0.7), this.DrawShape(g, j, t);
		}
		if (b & K.e_jointBit) for (c = this.m_jointList; c; c = c.m_next) this.DrawJoint(c);
		if (b & K.e_controllerBit) for (c = this.m_controllerList; c; c = c.m_next) c.Draw(this.m_debugDraw);
		if (b & K.e_pairBit) {
		  t.Set(0.3, 0.9, 0.9);
		  for (c = this.m_contactManager.m_contactList; c; c = c.GetNext()) g = c.GetFixtureA(), d = c.GetFixtureB(), g = g.GetAABB().GetCenter(), d = d.GetAABB().GetCenter(), this.m_debugDraw.DrawSegment(g, d, t);
		}
		if (b & K.e_aabbBit) {
		  g = this.m_contactManager.m_broadPhase;
		  j = [new e(), new e(), new e(), new e()];
		  for (c = this.m_bodyList; c; c = c.GetNext()) if (!1 != c.IsActive()) for (d = c.GetFixtureList(); d; d = d.GetNext()) {
			var E = g.GetFatAABB(d.m_proxy);
			j[0].Set(E.lowerBound.x, E.lowerBound.y);
			j[1].Set(E.upperBound.x, E.lowerBound.y);
			j[2].Set(E.upperBound.x, E.upperBound.y);
			j[3].Set(E.lowerBound.x, E.upperBound.y);
			this.m_debugDraw.DrawPolygon(j, 4, t);
		  }
		}
		if (b & K.e_centerOfMassBit) for (c = this.m_bodyList; c; c = c.m_next) j = z.s_xf, j.R = c.m_xf.R, j.position = c.GetWorldCenter(), this.m_debugDraw.DrawTransform(j);
	  }
	};
	z.prototype.QueryAABB = function (b, c) {
	  var d = this.m_contactManager.m_broadPhase;
	  d.Query(function (c) {
		return b(d.GetUserData(c));
	  }, c);
	};
	z.prototype.QueryShape = function (b, c, e) {
	  void 0 === e && (e = null);
	  null == e && (e = new d(), e.SetIdentity());
	  var f = this.m_contactManager.m_broadPhase,
		g = new n();
	  c.ComputeAABB(g, e);
	  f.Query(function (d) {
		d = f.GetUserData(d) instanceof R ? f.GetUserData(d) : null;
		return G.TestOverlap(c, e, d.GetShape(), d.GetBody().GetTransform()) ? b(d) : !0;
	  }, g);
	};
	z.prototype.QueryPoint = function (b, c) {
	  var d = this.m_contactManager.m_broadPhase,
		e = new n();
	  e.lowerBound.Set(c.x - j.b2_linearSlop, c.y - j.b2_linearSlop);
	  e.upperBound.Set(c.x + j.b2_linearSlop, c.y + j.b2_linearSlop);
	  d.Query(function (e) {
		e = d.GetUserData(e) instanceof R ? d.GetUserData(e) : null;
		return e.TestPoint(c) ? b(e) : !0;
	  }, e);
	};
	z.prototype.RayCast = function (b, c, d) {
	  var f = this.m_contactManager.m_broadPhase,
		g = new A(),
		j = new s(c, d);
	  f.RayCast(function (j, t) {
		var z = f.GetUserData(t),
		  z = z instanceof R ? z : null;
		if (z.RayCast(g, j)) {
		  var E = g.fraction,
			m = new e((1 - E) * c.x + E * d.x, (1 - E) * c.y + E * d.y);
		  return b(z, m, g.normal, E);
		}
		return j.maxFraction;
	  }, j);
	};
	z.prototype.RayCastOne = function (b, c) {
	  var d;
	  this.RayCast(function (b, c, e, f) {
		void 0 === f && (f = 0);
		d = b;
		return f;
	  }, b, c);
	  return d;
	};
	z.prototype.RayCastAll = function (b, c) {
	  var d = new Vector();
	  this.RayCast(function (b) {
		d[d.length] = b;
		return 1;
	  }, b, c);
	  return d;
	};
	z.prototype.GetBodyList = function () {
	  return this.m_bodyList;
	};
	z.prototype.GetJointList = function () {
	  return this.m_jointList;
	};
	z.prototype.GetContactList = function () {
	  return this.m_contactList;
	};
	z.prototype.IsLocked = function () {
	  return 0 < (this.m_flags & z.e_locked);
	};
	z.prototype.Solve = function (b) {
	  for (var c, d = this.m_controllerList; d; d = d.m_next) d.Step(b);
	  d = this.m_island;
	  d.Initialize(this.m_bodyCount, this.m_contactCount, this.m_jointCount, null, this.m_contactManager.m_contactListener, this.m_contactSolver);
	  for (c = this.m_bodyList; c; c = c.m_next) c.m_flags &= ~u.e_islandFlag;
	  for (var e = this.m_contactList; e; e = e.m_next) e.m_flags &= ~I.e_islandFlag;
	  for (e = this.m_jointList; e; e = e.m_next) e.m_islandFlag = !1;
	  parseInt(this.m_bodyCount);
	  for (var e = this.s_stack, f = this.m_bodyList; f; f = f.m_next) if (!(f.m_flags & u.e_islandFlag) && !(!1 == f.IsAwake() || !1 == f.IsActive()) && f.GetType() != u.b2_staticBody) {
		d.Clear();
		var g = 0;
		e[g++] = f;
		for (f.m_flags |= u.e_islandFlag; 0 < g;) if (c = e[--g], d.AddBody(c), !1 == c.IsAwake() && c.SetAwake(!0), c.GetType() != u.b2_staticBody) {
		  for (var j, t = c.m_contactList; t; t = t.next) if (!(t.contact.m_flags & I.e_islandFlag) && !(!0 == t.contact.IsSensor() || !1 == t.contact.IsEnabled() || !1 == t.contact.IsTouching())) d.AddContact(t.contact), t.contact.m_flags |= I.e_islandFlag, j = t.other, j.m_flags & u.e_islandFlag || (e[g++] = j, j.m_flags |= u.e_islandFlag);
		  for (c = c.m_jointList; c; c = c.next) !0 != c.joint.m_islandFlag && (j = c.other, !1 != j.IsActive() && (d.AddJoint(c.joint), c.joint.m_islandFlag = !0, j.m_flags & u.e_islandFlag || (e[g++] = j, j.m_flags |= u.e_islandFlag)));
		}
		d.Solve(b, this.m_gravity, this.m_allowSleep);
		for (g = 0; g < d.m_bodyCount; ++g) c = d.m_bodies[g], c.GetType() == u.b2_staticBody && (c.m_flags &= ~u.e_islandFlag);
	  }
	  for (g = 0; g < e.length && e[g]; ++g) e[g] = null;
	  for (c = this.m_bodyList; c; c = c.m_next) !1 == c.IsAwake() || !1 == c.IsActive() || c.GetType() != u.b2_staticBody && c.SynchronizeFixtures();
	  this.m_contactManager.FindNewContacts();
	};
	z.prototype.SolveTOI = function (b) {
	  var c,
		d,
		e,
		f = this.m_island;
	  f.Initialize(this.m_bodyCount, j.b2_maxTOIContactsPerIsland, j.b2_maxTOIJointsPerIsland, null, this.m_contactManager.m_contactListener, this.m_contactSolver);
	  var g = z.s_queue;
	  for (c = this.m_bodyList; c; c = c.m_next) c.m_flags &= ~u.e_islandFlag, c.m_sweep.t0 = 0;
	  for (e = this.m_contactList; e; e = e.m_next) e.m_flags &= ~(I.e_toiFlag | I.e_islandFlag);
	  for (e = this.m_jointList; e; e = e.m_next) e.m_islandFlag = !1;
	  for (;;) {
		var t = null,
		  E = 1;
		for (e = this.m_contactList; e; e = e.m_next) if (!(!0 == e.IsSensor() || !1 == e.IsEnabled() || !1 == e.IsContinuous())) {
		  if (e.m_flags & I.e_toiFlag) c = e.m_toi;else {
			c = e.m_fixtureA;
			d = e.m_fixtureB;
			c = c.m_body;
			d = d.m_body;
			if ((c.GetType() != u.b2_dynamicBody || !1 == c.IsAwake()) && (d.GetType() != u.b2_dynamicBody || !1 == d.IsAwake())) continue;
			var m = c.m_sweep.t0;
			c.m_sweep.t0 < d.m_sweep.t0 ? (m = d.m_sweep.t0, c.m_sweep.Advance(m)) : d.m_sweep.t0 < c.m_sweep.t0 && (m = c.m_sweep.t0, d.m_sweep.Advance(m));
			c = e.ComputeTOI(c.m_sweep, d.m_sweep);
			j.b2Assert(0 <= c && 1 >= c);
			0 < c && 1 > c && (c = (1 - c) * m + c, 1 < c && (c = 1));
			e.m_toi = c;
			e.m_flags |= I.e_toiFlag;
		  }
		  Number.MIN_VALUE < c && c < E && (t = e, E = c);
		}
		if (null == t || 1 - 100 * Number.MIN_VALUE < E) break;
		c = t.m_fixtureA;
		d = t.m_fixtureB;
		c = c.m_body;
		d = d.m_body;
		z.s_backupA.Set(c.m_sweep);
		z.s_backupB.Set(d.m_sweep);
		c.Advance(E);
		d.Advance(E);
		t.Update(this.m_contactManager.m_contactListener);
		t.m_flags &= ~I.e_toiFlag;
		if (!0 == t.IsSensor() || !1 == t.IsEnabled()) c.m_sweep.Set(z.s_backupA), d.m_sweep.Set(z.s_backupB), c.SynchronizeTransform(), d.SynchronizeTransform();else if (!1 != t.IsTouching()) {
		  c.GetType() != u.b2_dynamicBody && (c = d);
		  f.Clear();
		  t = e = 0;
		  g[e + t++] = c;
		  for (c.m_flags |= u.e_islandFlag; 0 < t;) if (c = g[e++], --t, f.AddBody(c), !1 == c.IsAwake() && c.SetAwake(!0), c.GetType() == u.b2_dynamicBody) {
			for (d = c.m_contactList; d && f.m_contactCount != f.m_contactCapacity; d = d.next) if (!(d.contact.m_flags & I.e_islandFlag) && !(!0 == d.contact.IsSensor() || !1 == d.contact.IsEnabled() || !1 == d.contact.IsTouching())) f.AddContact(d.contact), d.contact.m_flags |= I.e_islandFlag, m = d.other, m.m_flags & u.e_islandFlag || (m.GetType() != u.b2_staticBody && (m.Advance(E), m.SetAwake(!0)), g[e + t] = m, ++t, m.m_flags |= u.e_islandFlag);
			for (c = c.m_jointList; c; c = c.next) f.m_jointCount != f.m_jointCapacity && !0 != c.joint.m_islandFlag && (m = c.other, !1 != m.IsActive() && (f.AddJoint(c.joint), c.joint.m_islandFlag = !0, m.m_flags & u.e_islandFlag || (m.GetType() != u.b2_staticBody && (m.Advance(E), m.SetAwake(!0)), g[e + t] = m, ++t, m.m_flags |= u.e_islandFlag)));
		  }
		  e = z.s_timestep;
		  e.warmStarting = !1;
		  e.dt = (1 - E) * b.dt;
		  e.inv_dt = 1 / e.dt;
		  e.dtRatio = 0;
		  e.velocityIterations = b.velocityIterations;
		  e.positionIterations = b.positionIterations;
		  f.SolveTOI(e);
		  for (E = E = 0; E < f.m_bodyCount; ++E) if (c = f.m_bodies[E], c.m_flags &= ~u.e_islandFlag, !1 != c.IsAwake() && c.GetType() == u.b2_dynamicBody) {
			c.SynchronizeFixtures();
			for (d = c.m_contactList; d; d = d.next) d.contact.m_flags &= ~I.e_toiFlag;
		  }
		  for (E = 0; E < f.m_contactCount; ++E) e = f.m_contacts[E], e.m_flags &= ~(I.e_toiFlag | I.e_islandFlag);
		  for (E = 0; E < f.m_jointCount; ++E) e = f.m_joints[E], e.m_islandFlag = !1;
		  this.m_contactManager.FindNewContacts();
		}
	  }
	};
	z.prototype.DrawJoint = function (b) {
	  var c = b.GetBodyA(),
		d = b.GetBodyB(),
		e = c.m_xf.position,
		f = d.m_xf.position,
		g = b.GetAnchorA(),
		j = b.GetAnchorB(),
		t = z.s_jointColor;
	  switch (b.m_type) {
		case ba.e_distanceJoint:
		  this.m_debugDraw.DrawSegment(g, j, t);
		  break;
		case ba.e_pulleyJoint:
		  c = b instanceof T ? b : null;
		  b = c.GetGroundAnchorA();
		  c = c.GetGroundAnchorB();
		  this.m_debugDraw.DrawSegment(b, g, t);
		  this.m_debugDraw.DrawSegment(c, j, t);
		  this.m_debugDraw.DrawSegment(b, c, t);
		  break;
		case ba.e_mouseJoint:
		  this.m_debugDraw.DrawSegment(g, j, t);
		  break;
		default:
		  c != this.m_groundBody && this.m_debugDraw.DrawSegment(e, g, t), this.m_debugDraw.DrawSegment(g, j, t), d != this.m_groundBody && this.m_debugDraw.DrawSegment(f, j, t);
	  }
	};
	z.prototype.DrawShape = function (c, d, e) {
	  switch (c.m_type) {
		case G.e_circleShape:
		  var f = c instanceof B ? c : null;
		  this.m_debugDraw.DrawSolidCircle(b.MulX(d, f.m_p), f.m_radius, d.R.col1, e);
		  break;
		case G.e_polygonShape:
		  f = c instanceof F ? c : null;
		  c = parseInt(f.GetVertexCount());
		  for (var g = f.GetVertices(), j = new Vector(c), f = 0; f < c; ++f) j[f] = b.MulX(d, g[f]);
		  this.m_debugDraw.DrawSolidPolygon(j, c, e);
		  break;
		case G.e_edgeShape:
		  f = c instanceof C ? c : null, this.m_debugDraw.DrawSegment(b.MulX(d, f.GetVertex1()), b.MulX(d, f.GetVertex2()), e);
	  }
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.b2World.s_timestep2 = new t();
	  Box2D.Dynamics.b2World.s_xf = new d();
	  Box2D.Dynamics.b2World.s_backupA = new c();
	  Box2D.Dynamics.b2World.s_backupB = new c();
	  Box2D.Dynamics.b2World.s_timestep = new t();
	  Box2D.Dynamics.b2World.s_queue = new Vector();
	  Box2D.Dynamics.b2World.s_jointColor = new f(0.5, 0.8, 0.8);
	  Box2D.Dynamics.b2World.e_newFixture = 1;
	  Box2D.Dynamics.b2World.e_locked = 2;
	});
  })();
  (function () {
	var b = Box2D.Collision.Shapes.b2CircleShape,
	  c = Box2D.Collision.Shapes.b2EdgeShape,
	  d = Box2D.Collision.Shapes.b2PolygonShape,
	  e = Box2D.Collision.Shapes.b2Shape,
	  f = Box2D.Dynamics.Contacts.b2CircleContact,
	  j = Box2D.Dynamics.Contacts.b2Contact,
	  n = Box2D.Dynamics.Contacts.b2ContactConstraint,
	  m = Box2D.Dynamics.Contacts.b2ContactConstraintPoint,
	  g = Box2D.Dynamics.Contacts.b2ContactEdge,
	  s = Box2D.Dynamics.Contacts.b2ContactFactory,
	  A = Box2D.Dynamics.Contacts.b2ContactRegister,
	  B = Box2D.Dynamics.Contacts.b2ContactResult,
	  C = Box2D.Dynamics.Contacts.b2ContactSolver,
	  D = Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,
	  F = Box2D.Dynamics.Contacts.b2NullContact,
	  G = Box2D.Dynamics.Contacts.b2PolyAndCircleContact,
	  u = Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,
	  H = Box2D.Dynamics.Contacts.b2PolygonContact,
	  M = Box2D.Dynamics.Contacts.b2PositionSolverManifold,
	  N = Box2D.Dynamics.b2Body,
	  P = Box2D.Dynamics.b2TimeStep,
	  S = Box2D.Common.b2Settings,
	  K = Box2D.Common.Math.b2Mat22,
	  ha = Box2D.Common.Math.b2Math,
	  Q = Box2D.Common.Math.b2Vec2,
	  R = Box2D.Collision.b2Collision,
	  ca = Box2D.Collision.b2ContactID,
	  W = Box2D.Collision.b2Manifold,
	  t = Box2D.Collision.b2TimeOfImpact,
	  z = Box2D.Collision.b2TOIInput,
	  I = Box2D.Collision.b2WorldManifold;
	Box2D.inherit(f, Box2D.Dynamics.Contacts.b2Contact);
	f.prototype.__super = Box2D.Dynamics.Contacts.b2Contact.prototype;
	f.b2CircleContact = function () {
	  Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
	};
	f.Create = function () {
	  return new f();
	};
	f.Destroy = function () {};
	f.prototype.Reset = function (b, c) {
	  this.__super.Reset.call(this, b, c);
	};
	f.prototype.Evaluate = function () {
	  var c = this.m_fixtureA.GetBody(),
		d = this.m_fixtureB.GetBody();
	  R.CollideCircles(this.m_manifold, this.m_fixtureA.GetShape() instanceof b ? this.m_fixtureA.GetShape() : null, c.m_xf, this.m_fixtureB.GetShape() instanceof b ? this.m_fixtureB.GetShape() : null, d.m_xf);
	};
	j.b2Contact = function () {
	  this.m_nodeA = new g();
	  this.m_nodeB = new g();
	  this.m_manifold = new W();
	  this.m_oldManifold = new W();
	};
	j.prototype.GetManifold = function () {
	  return this.m_manifold;
	};
	j.prototype.GetWorldManifold = function (b) {
	  var c = this.m_fixtureA.GetBody(),
		d = this.m_fixtureB.GetBody(),
		e = this.m_fixtureA.GetShape(),
		f = this.m_fixtureB.GetShape();
	  b.Initialize(this.m_manifold, c.GetTransform(), e.m_radius, d.GetTransform(), f.m_radius);
	};
	j.prototype.IsTouching = function () {
	  return (this.m_flags & j.e_touchingFlag) == j.e_touchingFlag;
	};
	j.prototype.IsContinuous = function () {
	  return (this.m_flags & j.e_continuousFlag) == j.e_continuousFlag;
	};
	j.prototype.SetSensor = function (b) {
	  this.m_flags = b ? this.m_flags | j.e_sensorFlag : this.m_flags & ~j.e_sensorFlag;
	};
	j.prototype.IsSensor = function () {
	  return (this.m_flags & j.e_sensorFlag) == j.e_sensorFlag;
	};
	j.prototype.SetEnabled = function (b) {
	  this.m_flags = b ? this.m_flags | j.e_enabledFlag : this.m_flags & ~j.e_enabledFlag;
	};
	j.prototype.IsEnabled = function () {
	  return (this.m_flags & j.e_enabledFlag) == j.e_enabledFlag;
	};
	j.prototype.GetNext = function () {
	  return this.m_next;
	};
	j.prototype.GetFixtureA = function () {
	  return this.m_fixtureA;
	};
	j.prototype.GetFixtureB = function () {
	  return this.m_fixtureB;
	};
	j.prototype.FlagForFiltering = function () {
	  this.m_flags |= j.e_filterFlag;
	};
	j.prototype.b2Contact = function () {};
	j.prototype.Reset = function (b, c) {
	  void 0 === b && (b = null);
	  void 0 === c && (c = null);
	  this.m_flags = j.e_enabledFlag;
	  if (!b || !c) this.m_fixtureB = this.m_fixtureA = null;else {
		if (b.IsSensor() || c.IsSensor()) this.m_flags |= j.e_sensorFlag;
		var d = b.GetBody(),
		  e = c.GetBody();
		if (d.GetType() != N.b2_dynamicBody || d.IsBullet() || e.GetType() != N.b2_dynamicBody || e.IsBullet()) this.m_flags |= j.e_continuousFlag;
		this.m_fixtureA = b;
		this.m_fixtureB = c;
		this.m_manifold.m_pointCount = 0;
		this.m_next = this.m_prev = null;
		this.m_nodeA.contact = null;
		this.m_nodeA.prev = null;
		this.m_nodeA.next = null;
		this.m_nodeA.other = null;
		this.m_nodeB.contact = null;
		this.m_nodeB.prev = null;
		this.m_nodeB.next = null;
		this.m_nodeB.other = null;
	  }
	};
	j.prototype.Update = function (b) {
	  var c = this.m_oldManifold;
	  this.m_oldManifold = this.m_manifold;
	  this.m_manifold = c;
	  this.m_flags |= j.e_enabledFlag;
	  var d = !1,
		c = (this.m_flags & j.e_touchingFlag) == j.e_touchingFlag,
		f = this.m_fixtureA.m_body,
		g = this.m_fixtureB.m_body,
		t = this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
	  if (this.m_flags & j.e_sensorFlag) t && (d = this.m_fixtureA.GetShape(), t = this.m_fixtureB.GetShape(), f = f.GetTransform(), g = g.GetTransform(), d = e.TestOverlap(d, f, t, g)), this.m_manifold.m_pointCount = 0;else {
		this.m_flags = f.GetType() != N.b2_dynamicBody || f.IsBullet() || g.GetType() != N.b2_dynamicBody || g.IsBullet() ? this.m_flags | j.e_continuousFlag : this.m_flags & ~j.e_continuousFlag;
		if (t) {
		  this.Evaluate();
		  d = 0 < this.m_manifold.m_pointCount;
		  for (t = 0; t < this.m_manifold.m_pointCount; ++t) {
			var z = this.m_manifold.m_points[t];
			z.m_normalImpulse = 0;
			z.m_tangentImpulse = 0;
			for (var m = z.m_id, n = 0; n < this.m_oldManifold.m_pointCount; ++n) {
			  var I = this.m_oldManifold.m_points[n];
			  if (I.m_id.key == m.key) {
				z.m_normalImpulse = I.m_normalImpulse;
				z.m_tangentImpulse = I.m_tangentImpulse;
				break;
			  }
			}
		  }
		} else this.m_manifold.m_pointCount = 0;
		d != c && (f.SetAwake(!0), g.SetAwake(!0));
	  }
	  this.m_flags = d ? this.m_flags | j.e_touchingFlag : this.m_flags & ~j.e_touchingFlag;
	  !1 == c && !0 == d && b.BeginContact(this);
	  !0 == c && !1 == d && b.EndContact(this);
	  0 == (this.m_flags & j.e_sensorFlag) && b.PreSolve(this, this.m_oldManifold);
	};
	j.prototype.Evaluate = function () {};
	j.prototype.ComputeTOI = function (b, c) {
	  j.s_input.proxyA.Set(this.m_fixtureA.GetShape());
	  j.s_input.proxyB.Set(this.m_fixtureB.GetShape());
	  j.s_input.sweepA = b;
	  j.s_input.sweepB = c;
	  j.s_input.tolerance = S.b2_linearSlop;
	  return t.TimeOfImpact(j.s_input);
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.Contacts.b2Contact.e_sensorFlag = 1;
	  Box2D.Dynamics.Contacts.b2Contact.e_continuousFlag = 2;
	  Box2D.Dynamics.Contacts.b2Contact.e_islandFlag = 4;
	  Box2D.Dynamics.Contacts.b2Contact.e_toiFlag = 8;
	  Box2D.Dynamics.Contacts.b2Contact.e_touchingFlag = 16;
	  Box2D.Dynamics.Contacts.b2Contact.e_enabledFlag = 32;
	  Box2D.Dynamics.Contacts.b2Contact.e_filterFlag = 64;
	  Box2D.Dynamics.Contacts.b2Contact.s_input = new z();
	});
	n.b2ContactConstraint = function () {
	  this.localPlaneNormal = new Q();
	  this.localPoint = new Q();
	  this.normal = new Q();
	  this.normalMass = new K();
	  this.K = new K();
	};
	n.prototype.b2ContactConstraint = function () {
	  this.points = new Vector(S.b2_maxManifoldPoints);
	  for (var b = 0; b < S.b2_maxManifoldPoints; b++) this.points[b] = new m();
	};
	m.b2ContactConstraintPoint = function () {
	  this.localPoint = new Q();
	  this.rA = new Q();
	  this.rB = new Q();
	};
	g.b2ContactEdge = function () {};
	s.b2ContactFactory = function () {};
	s.prototype.b2ContactFactory = function (b) {
	  this.m_allocator = b;
	  this.InitializeRegisters();
	};
	s.prototype.AddType = function (b, c, d, e) {
	  void 0 === d && (d = 0);
	  void 0 === e && (e = 0);
	  this.m_registers[d][e].createFcn = b;
	  this.m_registers[d][e].destroyFcn = c;
	  this.m_registers[d][e].primary = !0;
	  d != e && (this.m_registers[e][d].createFcn = b, this.m_registers[e][d].destroyFcn = c, this.m_registers[e][d].primary = !1);
	};
	s.prototype.InitializeRegisters = function () {
	  this.m_registers = new Vector(e.e_shapeTypeCount);
	  for (var b = 0; b < e.e_shapeTypeCount; b++) {
		this.m_registers[b] = new Vector(e.e_shapeTypeCount);
		for (var c = 0; c < e.e_shapeTypeCount; c++) this.m_registers[b][c] = new A();
	  }
	  this.AddType(f.Create, f.Destroy, e.e_circleShape, e.e_circleShape);
	  this.AddType(G.Create, G.Destroy, e.e_polygonShape, e.e_circleShape);
	  this.AddType(H.Create, H.Destroy, e.e_polygonShape, e.e_polygonShape);
	  this.AddType(D.Create, D.Destroy, e.e_edgeShape, e.e_circleShape);
	  this.AddType(u.Create, u.Destroy, e.e_polygonShape, e.e_edgeShape);
	};
	s.prototype.Create = function (b, c) {
	  var d = parseInt(b.GetType()),
		e = parseInt(c.GetType()),
		d = this.m_registers[d][e];
	  if (d.pool) return e = d.pool, d.pool = e.m_next, d.poolCount--, e.Reset(b, c), e;
	  e = d.createFcn;
	  return null != e ? (d.primary ? (e = e(this.m_allocator), e.Reset(b, c)) : (e = e(this.m_allocator), e.Reset(c, b)), e) : null;
	};
	s.prototype.Destroy = function (b) {
	  0 < b.m_manifold.m_pointCount && (b.m_fixtureA.m_body.SetAwake(!0), b.m_fixtureB.m_body.SetAwake(!0));
	  var c = parseInt(b.m_fixtureA.GetType()),
		d = parseInt(b.m_fixtureB.GetType()),
		c = this.m_registers[c][d];
	  c.poolCount++;
	  b.m_next = c.pool;
	  c.pool = b;
	  c = c.destroyFcn;
	  c(b, this.m_allocator);
	};
	A.b2ContactRegister = function () {};
	B.b2ContactResult = function () {
	  this.position = new Q();
	  this.normal = new Q();
	  this.id = new ca();
	};
	C.b2ContactSolver = function () {
	  this.m_step = new P();
	  this.m_constraints = new Vector();
	};
	C.prototype.b2ContactSolver = function () {};
	C.prototype.Initialize = function (b, c, d, e) {
	  void 0 === d && (d = 0);
	  var f;
	  this.m_step.Set(b);
	  this.m_allocator = e;
	  for (this.m_constraintCount = d; this.m_constraints.length < this.m_constraintCount;) this.m_constraints[this.m_constraints.length] = new n();
	  for (b = 0; b < d; ++b) {
		f = c[b];
		e = f.m_fixtureA;
		var g = f.m_fixtureB,
		  j = e.m_shape.m_radius,
		  t = g.m_shape.m_radius,
		  z = e.m_body,
		  m = g.m_body,
		  I = f.GetManifold(),
		  u = S.b2MixFriction(e.GetFriction(), g.GetFriction()),
		  s = S.b2MixRestitution(e.GetRestitution(), g.GetRestitution()),
		  B = z.m_linearVelocity.x,
		  D = z.m_linearVelocity.y,
		  A = m.m_linearVelocity.x,
		  F = m.m_linearVelocity.y,
		  G = z.m_angularVelocity,
		  M = m.m_angularVelocity;
		S.b2Assert(0 < I.m_pointCount);
		C.s_worldManifold.Initialize(I, z.m_xf, j, m.m_xf, t);
		g = C.s_worldManifold.m_normal.x;
		f = C.s_worldManifold.m_normal.y;
		e = this.m_constraints[b];
		e.bodyA = z;
		e.bodyB = m;
		e.manifold = I;
		e.normal.x = g;
		e.normal.y = f;
		e.pointCount = I.m_pointCount;
		e.friction = u;
		e.restitution = s;
		e.localPlaneNormal.x = I.m_localPlaneNormal.x;
		e.localPlaneNormal.y = I.m_localPlaneNormal.y;
		e.localPoint.x = I.m_localPoint.x;
		e.localPoint.y = I.m_localPoint.y;
		e.radius = j + t;
		e.type = I.m_type;
		for (j = 0; j < e.pointCount; ++j) {
		  u = I.m_points[j];
		  t = e.points[j];
		  t.normalImpulse = u.m_normalImpulse;
		  t.tangentImpulse = u.m_tangentImpulse;
		  t.localPoint.SetV(u.m_localPoint);
		  var u = t.rA.x = C.s_worldManifold.m_points[j].x - z.m_sweep.c.x,
			s = t.rA.y = C.s_worldManifold.m_points[j].y - z.m_sweep.c.y,
			H = t.rB.x = C.s_worldManifold.m_points[j].x - m.m_sweep.c.x,
			N = t.rB.y = C.s_worldManifold.m_points[j].y - m.m_sweep.c.y,
			K = u * f - s * g,
			P = H * f - N * g,
			K = K * K,
			P = P * P;
		  t.normalMass = 1 / (z.m_invMass + m.m_invMass + z.m_invI * K + m.m_invI * P);
		  var Q = z.m_mass * z.m_invMass + m.m_mass * m.m_invMass,
			Q = Q + (z.m_mass * z.m_invI * K + m.m_mass * m.m_invI * P);
		  t.equalizedMass = 1 / Q;
		  P = f;
		  Q = -g;
		  K = u * Q - s * P;
		  P = H * Q - N * P;
		  K *= K;
		  P *= P;
		  t.tangentMass = 1 / (z.m_invMass + m.m_invMass + z.m_invI * K + m.m_invI * P);
		  t.velocityBias = 0;
		  u = e.normal.x * (A + -M * N - B - -G * s) + e.normal.y * (F + M * H - D - G * u);
		  u < -S.b2_velocityThreshold && (t.velocityBias += -e.restitution * u);
		}
		2 == e.pointCount && (F = e.points[0], A = e.points[1], I = z.m_invMass, z = z.m_invI, B = m.m_invMass, m = m.m_invI, D = F.rA.x * f - F.rA.y * g, F = F.rB.x * f - F.rB.y * g, G = A.rA.x * f - A.rA.y * g, A = A.rB.x * f - A.rB.y * g, g = I + B + z * D * D + m * F * F, f = I + B + z * G * G + m * A * A, m = I + B + z * D * G + m * F * A, g * g < 100 * (g * f - m * m) ? (e.K.col1.Set(g, m), e.K.col2.Set(m, f), e.K.GetInverse(e.normalMass)) : e.pointCount = 1);
	  }
	};
	C.prototype.InitVelocityConstraints = function (b) {
	  for (var c = 0; c < this.m_constraintCount; ++c) {
		var d = this.m_constraints[c],
		  e = d.bodyA,
		  f = d.bodyB,
		  g = e.m_invMass,
		  j = e.m_invI,
		  t = f.m_invMass,
		  z = f.m_invI,
		  m = d.normal.x,
		  n = d.normal.y,
		  I = n,
		  u = -m,
		  s = 0,
		  B = 0;
		if (b.warmStarting) {
		  B = d.pointCount;
		  for (s = 0; s < B; ++s) {
			var C = d.points[s];
			C.normalImpulse *= b.dtRatio;
			C.tangentImpulse *= b.dtRatio;
			var D = C.normalImpulse * m + C.tangentImpulse * I,
			  A = C.normalImpulse * n + C.tangentImpulse * u;
			e.m_angularVelocity -= j * (C.rA.x * A - C.rA.y * D);
			e.m_linearVelocity.x -= g * D;
			e.m_linearVelocity.y -= g * A;
			f.m_angularVelocity += z * (C.rB.x * A - C.rB.y * D);
			f.m_linearVelocity.x += t * D;
			f.m_linearVelocity.y += t * A;
		  }
		} else {
		  B = d.pointCount;
		  for (s = 0; s < B; ++s) e = d.points[s], e.normalImpulse = 0, e.tangentImpulse = 0;
		}
	  }
	};
	C.prototype.SolveVelocityConstraints = function () {
	  for (var b = 0, c, d = 0, e = 0, f = 0, g = 0, j = 0, t = 0, z = 0, m, n = 0; n < this.m_constraintCount; ++n) {
		var f = this.m_constraints[n],
		  I = f.bodyA,
		  u = f.bodyB,
		  s = I.m_angularVelocity,
		  B = u.m_angularVelocity,
		  C = I.m_linearVelocity,
		  D = u.m_linearVelocity,
		  A = I.m_invMass,
		  F = I.m_invI,
		  G = u.m_invMass,
		  M = u.m_invI,
		  t = f.normal.x,
		  H = z = f.normal.y;
		m = -t;
		j = f.friction;
		for (b = 0; b < f.pointCount; b++) c = f.points[b], d = D.x - B * c.rB.y - C.x + s * c.rA.y, e = D.y + B * c.rB.x - C.y - s * c.rA.x, d = d * H + e * m, d = c.tangentMass * -d, e = j * c.normalImpulse, e = ha.Clamp(c.tangentImpulse + d, -e, e), d = e - c.tangentImpulse, g = d * H, d *= m, C.x -= A * g, C.y -= A * d, s -= F * (c.rA.x * d - c.rA.y * g), D.x += G * g, D.y += G * d, B += M * (c.rB.x * d - c.rB.y * g), c.tangentImpulse = e;
		parseInt(f.pointCount);
		if (1 == f.pointCount) c = f.points[0], d = D.x + -B * c.rB.y - C.x - -s * c.rA.y, e = D.y + B * c.rB.x - C.y - s * c.rA.x, f = d * t + e * z, d = -c.normalMass * (f - c.velocityBias), e = c.normalImpulse + d, e = 0 < e ? e : 0, d = e - c.normalImpulse, g = d * t, d *= z, C.x -= A * g, C.y -= A * d, s -= F * (c.rA.x * d - c.rA.y * g), D.x += G * g, D.y += G * d, B += M * (c.rB.x * d - c.rB.y * g), c.normalImpulse = e;else {
		  c = f.points[0];
		  var b = f.points[1],
			d = c.normalImpulse,
			j = b.normalImpulse,
			N = (D.x - B * c.rB.y - C.x + s * c.rA.y) * t + (D.y + B * c.rB.x - C.y - s * c.rA.x) * z,
			K = (D.x - B * b.rB.y - C.x + s * b.rA.y) * t + (D.y + B * b.rB.x - C.y - s * b.rA.x) * z,
			e = N - c.velocityBias,
			g = K - b.velocityBias;
		  m = f.K;
		  e -= m.col1.x * d + m.col2.x * j;
		  for (g -= m.col1.y * d + m.col2.y * j;;) {
			m = f.normalMass;
			H = -(m.col1.x * e + m.col2.x * g);
			m = -(m.col1.y * e + m.col2.y * g);
			if (0 <= H && 0 <= m) {
			  d = H - d;
			  j = m - j;
			  f = d * t;
			  d *= z;
			  t *= j;
			  z *= j;
			  C.x -= A * (f + t);
			  C.y -= A * (d + z);
			  s -= F * (c.rA.x * d - c.rA.y * f + b.rA.x * z - b.rA.y * t);
			  D.x += G * (f + t);
			  D.y += G * (d + z);
			  B += M * (c.rB.x * d - c.rB.y * f + b.rB.x * z - b.rB.y * t);
			  c.normalImpulse = H;
			  b.normalImpulse = m;
			  break;
			}
			H = -c.normalMass * e;
			m = 0;
			K = f.K.col1.y * H + g;
			if (0 <= H && 0 <= K) {
			  d = H - d;
			  j = m - j;
			  f = d * t;
			  d *= z;
			  t *= j;
			  z *= j;
			  C.x -= A * (f + t);
			  C.y -= A * (d + z);
			  s -= F * (c.rA.x * d - c.rA.y * f + b.rA.x * z - b.rA.y * t);
			  D.x += G * (f + t);
			  D.y += G * (d + z);
			  B += M * (c.rB.x * d - c.rB.y * f + b.rB.x * z - b.rB.y * t);
			  c.normalImpulse = H;
			  b.normalImpulse = m;
			  break;
			}
			H = 0;
			m = -b.normalMass * g;
			N = f.K.col2.x * m + e;
			if (0 <= m && 0 <= N) {
			  d = H - d;
			  j = m - j;
			  f = d * t;
			  d *= z;
			  t *= j;
			  z *= j;
			  C.x -= A * (f + t);
			  C.y -= A * (d + z);
			  s -= F * (c.rA.x * d - c.rA.y * f + b.rA.x * z - b.rA.y * t);
			  D.x += G * (f + t);
			  D.y += G * (d + z);
			  B += M * (c.rB.x * d - c.rB.y * f + b.rB.x * z - b.rB.y * t);
			  c.normalImpulse = H;
			  b.normalImpulse = m;
			  break;
			}
			m = H = 0;
			N = e;
			K = g;
			if (0 <= N && 0 <= K) {
			  d = H - d;
			  j = m - j;
			  f = d * t;
			  d *= z;
			  t *= j;
			  z *= j;
			  C.x -= A * (f + t);
			  C.y -= A * (d + z);
			  s -= F * (c.rA.x * d - c.rA.y * f + b.rA.x * z - b.rA.y * t);
			  D.x += G * (f + t);
			  D.y += G * (d + z);
			  B += M * (c.rB.x * d - c.rB.y * f + b.rB.x * z - b.rB.y * t);
			  c.normalImpulse = H;
			  b.normalImpulse = m;
			  break;
			}
			break;
		  }
		}
		I.m_angularVelocity = s;
		u.m_angularVelocity = B;
	  }
	};
	C.prototype.FinalizeVelocityConstraints = function () {
	  for (var b = 0; b < this.m_constraintCount; ++b) for (var c = this.m_constraints[b], d = c.manifold, e = 0; e < c.pointCount; ++e) {
		var f = d.m_points[e],
		  g = c.points[e];
		f.m_normalImpulse = g.normalImpulse;
		f.m_tangentImpulse = g.tangentImpulse;
	  }
	};
	C.prototype.SolvePositionConstraints = function (b) {
	  void 0 === b && (b = 0);
	  for (var c = 0, d = 0; d < this.m_constraintCount; d++) {
		var e = this.m_constraints[d],
		  f = e.bodyA,
		  g = e.bodyB,
		  j = f.m_mass * f.m_invMass,
		  t = f.m_mass * f.m_invI,
		  z = g.m_mass * g.m_invMass,
		  m = g.m_mass * g.m_invI;
		C.s_psm.Initialize(e);
		for (var I = C.s_psm.m_normal, n = 0; n < e.pointCount; n++) {
		  var s = e.points[n],
			u = C.s_psm.m_points[n],
			B = C.s_psm.m_separations[n],
			D = u.x - f.m_sweep.c.x,
			A = u.y - f.m_sweep.c.y,
			F = u.x - g.m_sweep.c.x,
			u = u.y - g.m_sweep.c.y,
			c = c < B ? c : B,
			B = ha.Clamp(b * (B + S.b2_linearSlop), -S.b2_maxLinearCorrection, 0),
			B = -s.equalizedMass * B,
			s = B * I.x,
			B = B * I.y;
		  f.m_sweep.c.x -= j * s;
		  f.m_sweep.c.y -= j * B;
		  f.m_sweep.a -= t * (D * B - A * s);
		  f.SynchronizeTransform();
		  g.m_sweep.c.x += z * s;
		  g.m_sweep.c.y += z * B;
		  g.m_sweep.a += m * (F * B - u * s);
		  g.SynchronizeTransform();
		}
	  }
	  return c > -1.5 * S.b2_linearSlop;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold = new I();
	  Box2D.Dynamics.Contacts.b2ContactSolver.s_psm = new M();
	});
	Box2D.inherit(D, Box2D.Dynamics.Contacts.b2Contact);
	D.prototype.__super = Box2D.Dynamics.Contacts.b2Contact.prototype;
	D.b2EdgeAndCircleContact = function () {
	  Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
	};
	D.Create = function () {
	  return new D();
	};
	D.Destroy = function () {};
	D.prototype.Reset = function (b, c) {
	  this.__super.Reset.call(this, b, c);
	};
	D.prototype.Evaluate = function () {
	  var d = this.m_fixtureA.GetBody(),
		e = this.m_fixtureB.GetBody();
	  this.b2CollideEdgeAndCircle(this.m_manifold, this.m_fixtureA.GetShape() instanceof c ? this.m_fixtureA.GetShape() : null, d.m_xf, this.m_fixtureB.GetShape() instanceof b ? this.m_fixtureB.GetShape() : null, e.m_xf);
	};
	D.prototype.b2CollideEdgeAndCircle = function () {};
	Box2D.inherit(F, Box2D.Dynamics.Contacts.b2Contact);
	F.prototype.__super = Box2D.Dynamics.Contacts.b2Contact.prototype;
	F.b2NullContact = function () {
	  Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
	};
	F.prototype.b2NullContact = function () {
	  this.__super.b2Contact.call(this);
	};
	F.prototype.Evaluate = function () {};
	Box2D.inherit(G, Box2D.Dynamics.Contacts.b2Contact);
	G.prototype.__super = Box2D.Dynamics.Contacts.b2Contact.prototype;
	G.b2PolyAndCircleContact = function () {
	  Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
	};
	G.Create = function () {
	  return new G();
	};
	G.Destroy = function () {};
	G.prototype.Reset = function (b, c) {
	  this.__super.Reset.call(this, b, c);
	  S.b2Assert(b.GetType() == e.e_polygonShape);
	  S.b2Assert(c.GetType() == e.e_circleShape);
	};
	G.prototype.Evaluate = function () {
	  var c = this.m_fixtureA.m_body,
		e = this.m_fixtureB.m_body;
	  R.CollidePolygonAndCircle(this.m_manifold, this.m_fixtureA.GetShape() instanceof d ? this.m_fixtureA.GetShape() : null, c.m_xf, this.m_fixtureB.GetShape() instanceof b ? this.m_fixtureB.GetShape() : null, e.m_xf);
	};
	Box2D.inherit(u, Box2D.Dynamics.Contacts.b2Contact);
	u.prototype.__super = Box2D.Dynamics.Contacts.b2Contact.prototype;
	u.b2PolyAndEdgeContact = function () {
	  Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
	};
	u.Create = function () {
	  return new u();
	};
	u.Destroy = function () {};
	u.prototype.Reset = function (b, c) {
	  this.__super.Reset.call(this, b, c);
	  S.b2Assert(b.GetType() == e.e_polygonShape);
	  S.b2Assert(c.GetType() == e.e_edgeShape);
	};
	u.prototype.Evaluate = function () {
	  var b = this.m_fixtureA.GetBody(),
		e = this.m_fixtureB.GetBody();
	  this.b2CollidePolyAndEdge(this.m_manifold, this.m_fixtureA.GetShape() instanceof d ? this.m_fixtureA.GetShape() : null, b.m_xf, this.m_fixtureB.GetShape() instanceof c ? this.m_fixtureB.GetShape() : null, e.m_xf);
	};
	u.prototype.b2CollidePolyAndEdge = function () {};
	Box2D.inherit(H, Box2D.Dynamics.Contacts.b2Contact);
	H.prototype.__super = Box2D.Dynamics.Contacts.b2Contact.prototype;
	H.b2PolygonContact = function () {
	  Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
	};
	H.Create = function () {
	  return new H();
	};
	H.Destroy = function () {};
	H.prototype.Reset = function (b, c) {
	  this.__super.Reset.call(this, b, c);
	};
	H.prototype.Evaluate = function () {
	  var b = this.m_fixtureA.GetBody(),
		c = this.m_fixtureB.GetBody();
	  R.CollidePolygons(this.m_manifold, this.m_fixtureA.GetShape() instanceof d ? this.m_fixtureA.GetShape() : null, b.m_xf, this.m_fixtureB.GetShape() instanceof d ? this.m_fixtureB.GetShape() : null, c.m_xf);
	};
	M.b2PositionSolverManifold = function () {};
	M.prototype.b2PositionSolverManifold = function () {
	  this.m_normal = new Q();
	  this.m_separations = new Vector_a2j_Number(S.b2_maxManifoldPoints);
	  this.m_points = new Vector(S.b2_maxManifoldPoints);
	  for (var b = 0; b < S.b2_maxManifoldPoints; b++) this.m_points[b] = new Q();
	};
	M.prototype.Initialize = function (b) {
	  S.b2Assert(0 < b.pointCount);
	  var c = 0,
		d = 0,
		e = 0,
		f,
		g = 0,
		j = 0;
	  switch (b.type) {
		case W.e_circles:
		  f = b.bodyA.m_xf.R;
		  e = b.localPoint;
		  c = b.bodyA.m_xf.position.x + (f.col1.x * e.x + f.col2.x * e.y);
		  d = b.bodyA.m_xf.position.y + (f.col1.y * e.x + f.col2.y * e.y);
		  f = b.bodyB.m_xf.R;
		  e = b.points[0].localPoint;
		  g = b.bodyB.m_xf.position.x + (f.col1.x * e.x + f.col2.x * e.y);
		  f = b.bodyB.m_xf.position.y + (f.col1.y * e.x + f.col2.y * e.y);
		  var e = g - c,
			j = f - d,
			t = e * e + j * j;
		  t > Number.MIN_VALUE * Number.MIN_VALUE ? (t = Math.sqrt(t), this.m_normal.x = e / t, this.m_normal.y = j / t) : (this.m_normal.x = 1, this.m_normal.y = 0);
		  this.m_points[0].x = 0.5 * (c + g);
		  this.m_points[0].y = 0.5 * (d + f);
		  this.m_separations[0] = e * this.m_normal.x + j * this.m_normal.y - b.radius;
		  break;
		case W.e_faceA:
		  f = b.bodyA.m_xf.R;
		  e = b.localPlaneNormal;
		  this.m_normal.x = f.col1.x * e.x + f.col2.x * e.y;
		  this.m_normal.y = f.col1.y * e.x + f.col2.y * e.y;
		  f = b.bodyA.m_xf.R;
		  e = b.localPoint;
		  g = b.bodyA.m_xf.position.x + (f.col1.x * e.x + f.col2.x * e.y);
		  j = b.bodyA.m_xf.position.y + (f.col1.y * e.x + f.col2.y * e.y);
		  f = b.bodyB.m_xf.R;
		  for (c = 0; c < b.pointCount; ++c) e = b.points[c].localPoint, d = b.bodyB.m_xf.position.x + (f.col1.x * e.x + f.col2.x * e.y), e = b.bodyB.m_xf.position.y + (f.col1.y * e.x + f.col2.y * e.y), this.m_separations[c] = (d - g) * this.m_normal.x + (e - j) * this.m_normal.y - b.radius, this.m_points[c].x = d, this.m_points[c].y = e;
		  break;
		case W.e_faceB:
		  f = b.bodyB.m_xf.R;
		  e = b.localPlaneNormal;
		  this.m_normal.x = f.col1.x * e.x + f.col2.x * e.y;
		  this.m_normal.y = f.col1.y * e.x + f.col2.y * e.y;
		  f = b.bodyB.m_xf.R;
		  e = b.localPoint;
		  g = b.bodyB.m_xf.position.x + (f.col1.x * e.x + f.col2.x * e.y);
		  j = b.bodyB.m_xf.position.y + (f.col1.y * e.x + f.col2.y * e.y);
		  f = b.bodyA.m_xf.R;
		  for (c = 0; c < b.pointCount; ++c) e = b.points[c].localPoint, d = b.bodyA.m_xf.position.x + (f.col1.x * e.x + f.col2.x * e.y), e = b.bodyA.m_xf.position.y + (f.col1.y * e.x + f.col2.y * e.y), this.m_separations[c] = (d - g) * this.m_normal.x + (e - j) * this.m_normal.y - b.radius, this.m_points[c].Set(d, e);
		  this.m_normal.x *= -1;
		  this.m_normal.y *= -1;
	  }
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA = new Q();
	  Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB = new Q();
	});
  })();
  (function () {
	var b = Box2D.Common.Math.b2Mat22,
	  c = Box2D.Common.Math.b2Math,
	  d = Box2D.Common.Math.b2Vec2,
	  e = Box2D.Common.b2Color,
	  f = Box2D.Dynamics.Controllers.b2BuoyancyController,
	  j = Box2D.Dynamics.Controllers.b2ConstantAccelController,
	  n = Box2D.Dynamics.Controllers.b2ConstantForceController,
	  m = Box2D.Dynamics.Controllers.b2Controller,
	  g = Box2D.Dynamics.Controllers.b2ControllerEdge,
	  s = Box2D.Dynamics.Controllers.b2GravityController,
	  A = Box2D.Dynamics.Controllers.b2TensorDampingController;
	Box2D.inherit(f, Box2D.Dynamics.Controllers.b2Controller);
	f.prototype.__super = Box2D.Dynamics.Controllers.b2Controller.prototype;
	f.b2BuoyancyController = function () {
	  Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
	  this.normal = new d(0, -1);
	  this.density = this.offset = 0;
	  this.velocity = new d(0, 0);
	  this.linearDrag = 2;
	  this.angularDrag = 1;
	  this.useDensity = !1;
	  this.useWorldGravity = !0;
	  this.gravity = null;
	};
	f.prototype.Step = function () {
	  if (this.m_bodyList) {
		this.useWorldGravity && (this.gravity = this.GetWorld().GetGravity().Copy());
		for (var b = this.m_bodyList; b; b = b.nextBody) {
		  var c = b.body;
		  if (!1 != c.IsAwake()) {
			for (var e = new d(), f = new d(), g = 0, j = 0, m = c.GetFixtureList(); m; m = m.GetNext()) {
			  var n = new d(),
				s = m.GetShape().ComputeSubmergedArea(this.normal, this.offset, c.GetTransform(), n),
				g = g + s;
			  e.x += s * n.x;
			  e.y += s * n.y;
			  var A = 0,
				A = 1,
				j = j + s * A;
			  f.x += s * n.x * A;
			  f.y += s * n.y * A;
			}
			e.x /= g;
			e.y /= g;
			f.x /= j;
			f.y /= j;
			g < Number.MIN_VALUE || (j = this.gravity.GetNegative(), j.Multiply(this.density * g), c.ApplyForce(j, f), f = c.GetLinearVelocityFromWorldPoint(e), f.Subtract(this.velocity), f.Multiply(-this.linearDrag * g), c.ApplyForce(f, e), c.ApplyTorque(-c.GetInertia() / c.GetMass() * g * c.GetAngularVelocity() * this.angularDrag));
		  }
		}
	  }
	};
	f.prototype.Draw = function (b) {
	  var c = new d(),
		f = new d();
	  c.x = this.normal.x * this.offset + 1E3 * this.normal.y;
	  c.y = this.normal.y * this.offset - 1E3 * this.normal.x;
	  f.x = this.normal.x * this.offset - 1E3 * this.normal.y;
	  f.y = this.normal.y * this.offset + 1E3 * this.normal.x;
	  var g = new e(0, 0, 1);
	  b.DrawSegment(c, f, g);
	};
	Box2D.inherit(j, Box2D.Dynamics.Controllers.b2Controller);
	j.prototype.__super = Box2D.Dynamics.Controllers.b2Controller.prototype;
	j.b2ConstantAccelController = function () {
	  Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
	  this.A = new d(0, 0);
	};
	j.prototype.Step = function (b) {
	  b = new d(this.A.x * b.dt, this.A.y * b.dt);
	  for (var c = this.m_bodyList; c; c = c.nextBody) {
		var e = c.body;
		e.IsAwake() && e.SetLinearVelocity(new d(e.GetLinearVelocity().x + b.x, e.GetLinearVelocity().y + b.y));
	  }
	};
	Box2D.inherit(n, Box2D.Dynamics.Controllers.b2Controller);
	n.prototype.__super = Box2D.Dynamics.Controllers.b2Controller.prototype;
	n.b2ConstantForceController = function () {
	  Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
	  this.F = new d(0, 0);
	};
	n.prototype.Step = function () {
	  for (var b = this.m_bodyList; b; b = b.nextBody) {
		var c = b.body;
		c.IsAwake() && c.ApplyForce(this.F, c.GetWorldCenter());
	  }
	};
	m.b2Controller = function () {};
	m.prototype.Step = function () {};
	m.prototype.Draw = function () {};
	m.prototype.AddBody = function (b) {
	  var c = new g();
	  c.controller = this;
	  c.body = b;
	  c.nextBody = this.m_bodyList;
	  c.prevBody = null;
	  this.m_bodyList = c;
	  c.nextBody && (c.nextBody.prevBody = c);
	  this.m_bodyCount++;
	  c.nextController = b.m_controllerList;
	  c.prevController = null;
	  b.m_controllerList = c;
	  c.nextController && (c.nextController.prevController = c);
	  b.m_controllerCount++;
	};
	m.prototype.RemoveBody = function (b) {
	  for (var c = b.m_controllerList; c && c.controller != this;) c = c.nextController;
	  c.prevBody && (c.prevBody.nextBody = c.nextBody);
	  c.nextBody && (c.nextBody.prevBody = c.prevBody);
	  c.nextController && (c.nextController.prevController = c.prevController);
	  c.prevController && (c.prevController.nextController = c.nextController);
	  this.m_bodyList == c && (this.m_bodyList = c.nextBody);
	  b.m_controllerList == c && (b.m_controllerList = c.nextController);
	  b.m_controllerCount--;
	  this.m_bodyCount--;
	};
	m.prototype.Clear = function () {
	  for (; this.m_bodyList;) this.RemoveBody(this.m_bodyList.body);
	};
	m.prototype.GetNext = function () {
	  return this.m_next;
	};
	m.prototype.GetWorld = function () {
	  return this.m_world;
	};
	m.prototype.GetBodyList = function () {
	  return this.m_bodyList;
	};
	g.b2ControllerEdge = function () {};
	Box2D.inherit(s, Box2D.Dynamics.Controllers.b2Controller);
	s.prototype.__super = Box2D.Dynamics.Controllers.b2Controller.prototype;
	s.b2GravityController = function () {
	  Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
	  this.G = 1;
	  this.invSqr = !0;
	};
	s.prototype.Step = function () {
	  var b = null,
		c = null,
		e = null,
		f = 0,
		g = null,
		j = null,
		m = null,
		n = 0,
		s = 0,
		A = 0;
	  if (this.invSqr) for (b = this.m_bodyList; b; b = b.nextBody) {
		c = b.body;
		e = c.GetWorldCenter();
		f = c.GetMass();
		for (g = this.m_bodyList; g != b; g = g.nextBody) j = g.body, m = j.GetWorldCenter(), n = m.x - e.x, s = m.y - e.y, A = n * n + s * s, A < Number.MIN_VALUE || (n = new d(n, s), n.Multiply(this.G / A / Math.sqrt(A) * f * j.GetMass()), c.IsAwake() && c.ApplyForce(n, e), n.Multiply(-1), j.IsAwake() && j.ApplyForce(n, m));
	  } else for (b = this.m_bodyList; b; b = b.nextBody) {
		c = b.body;
		e = c.GetWorldCenter();
		f = c.GetMass();
		for (g = this.m_bodyList; g != b; g = g.nextBody) j = g.body, m = j.GetWorldCenter(), n = m.x - e.x, s = m.y - e.y, A = n * n + s * s, A < Number.MIN_VALUE || (n = new d(n, s), n.Multiply(this.G / A * f * j.GetMass()), c.IsAwake() && c.ApplyForce(n, e), n.Multiply(-1), j.IsAwake() && j.ApplyForce(n, m));
	  }
	};
	Box2D.inherit(A, Box2D.Dynamics.Controllers.b2Controller);
	A.prototype.__super = Box2D.Dynamics.Controllers.b2Controller.prototype;
	A.b2TensorDampingController = function () {
	  Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
	  this.T = new b();
	  this.maxTimestep = 0;
	};
	A.prototype.SetAxisAligned = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.T.col1.x = -b;
	  this.T.col1.y = 0;
	  this.T.col2.x = 0;
	  this.T.col2.y = -c;
	  this.maxTimestep = 0 < b || 0 < c ? 1 / Math.max(b, c) : 0;
	};
	A.prototype.Step = function (b) {
	  b = b.dt;
	  if (!(b <= Number.MIN_VALUE)) {
		b > this.maxTimestep && 0 < this.maxTimestep && (b = this.maxTimestep);
		for (var e = this.m_bodyList; e; e = e.nextBody) {
		  var f = e.body;
		  if (f.IsAwake()) {
			var g = f.GetWorldVector(c.MulMV(this.T, f.GetLocalVector(f.GetLinearVelocity())));
			f.SetLinearVelocity(new d(f.GetLinearVelocity().x + g.x * b, f.GetLinearVelocity().y + g.y * b));
		  }
		}
	  }
	};
  })();
  (function () {
	var b = Box2D.Common.b2Settings,
	  c = Box2D.Common.Math.b2Mat22,
	  d = Box2D.Common.Math.b2Mat33,
	  e = Box2D.Common.Math.b2Math,
	  f = Box2D.Common.Math.b2Vec2,
	  j = Box2D.Common.Math.b2Vec3,
	  n = Box2D.Dynamics.Joints.b2DistanceJoint,
	  m = Box2D.Dynamics.Joints.b2DistanceJointDef,
	  g = Box2D.Dynamics.Joints.b2FrictionJoint,
	  s = Box2D.Dynamics.Joints.b2FrictionJointDef,
	  A = Box2D.Dynamics.Joints.b2GearJoint,
	  B = Box2D.Dynamics.Joints.b2GearJointDef,
	  C = Box2D.Dynamics.Joints.b2Jacobian,
	  D = Box2D.Dynamics.Joints.b2Joint,
	  F = Box2D.Dynamics.Joints.b2JointDef,
	  G = Box2D.Dynamics.Joints.b2JointEdge,
	  u = Box2D.Dynamics.Joints.b2LineJoint,
	  H = Box2D.Dynamics.Joints.b2LineJointDef,
	  M = Box2D.Dynamics.Joints.b2MouseJoint,
	  N = Box2D.Dynamics.Joints.b2MouseJointDef,
	  P = Box2D.Dynamics.Joints.b2PrismaticJoint,
	  S = Box2D.Dynamics.Joints.b2PrismaticJointDef,
	  K = Box2D.Dynamics.Joints.b2PulleyJoint,
	  ha = Box2D.Dynamics.Joints.b2PulleyJointDef,
	  Q = Box2D.Dynamics.Joints.b2RevoluteJoint,
	  R = Box2D.Dynamics.Joints.b2RevoluteJointDef,
	  ca = Box2D.Dynamics.Joints.b2WeldJoint,
	  W = Box2D.Dynamics.Joints.b2WeldJointDef;
	Box2D.inherit(n, Box2D.Dynamics.Joints.b2Joint);
	n.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	n.b2DistanceJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_localAnchor1 = new f();
	  this.m_localAnchor2 = new f();
	  this.m_u = new f();
	};
	n.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
	};
	n.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
	};
	n.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_impulse * this.m_u.x, b * this.m_impulse * this.m_u.y);
	};
	n.prototype.GetReactionTorque = function () {
	  return 0;
	};
	n.prototype.GetLength = function () {
	  return this.m_length;
	};
	n.prototype.SetLength = function (b) {
	  void 0 === b && (b = 0);
	  this.m_length = b;
	};
	n.prototype.GetFrequency = function () {
	  return this.m_frequencyHz;
	};
	n.prototype.SetFrequency = function (b) {
	  void 0 === b && (b = 0);
	  this.m_frequencyHz = b;
	};
	n.prototype.GetDampingRatio = function () {
	  return this.m_dampingRatio;
	};
	n.prototype.SetDampingRatio = function (b) {
	  void 0 === b && (b = 0);
	  this.m_dampingRatio = b;
	};
	n.prototype.b2DistanceJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_localAnchor1.SetV(b.localAnchorA);
	  this.m_localAnchor2.SetV(b.localAnchorB);
	  this.m_length = b.length;
	  this.m_frequencyHz = b.frequencyHz;
	  this.m_dampingRatio = b.dampingRatio;
	  this.m_bias = this.m_gamma = this.m_impulse = 0;
	};
	n.prototype.InitVelocityConstraints = function (c) {
	  var d,
		e = 0,
		f = this.m_bodyA,
		g = this.m_bodyB;
	  d = f.m_xf.R;
	  var j = this.m_localAnchor1.x - f.m_sweep.localCenter.x,
		m = this.m_localAnchor1.y - f.m_sweep.localCenter.y,
		e = d.col1.x * j + d.col2.x * m,
		m = d.col1.y * j + d.col2.y * m,
		j = e;
	  d = g.m_xf.R;
	  var l = this.m_localAnchor2.x - g.m_sweep.localCenter.x,
		p = this.m_localAnchor2.y - g.m_sweep.localCenter.y,
		e = d.col1.x * l + d.col2.x * p,
		p = d.col1.y * l + d.col2.y * p,
		l = e;
	  this.m_u.x = g.m_sweep.c.x + l - f.m_sweep.c.x - j;
	  this.m_u.y = g.m_sweep.c.y + p - f.m_sweep.c.y - m;
	  e = Math.sqrt(this.m_u.x * this.m_u.x + this.m_u.y * this.m_u.y);
	  e > b.b2_linearSlop ? this.m_u.Multiply(1 / e) : this.m_u.SetZero();
	  d = j * this.m_u.y - m * this.m_u.x;
	  var n = l * this.m_u.y - p * this.m_u.x;
	  d = f.m_invMass + f.m_invI * d * d + g.m_invMass + g.m_invI * n * n;
	  this.m_mass = 0 != d ? 1 / d : 0;
	  if (0 < this.m_frequencyHz) {
		var e = e - this.m_length,
		  n = 2 * Math.PI * this.m_frequencyHz,
		  r = this.m_mass * n * n;
		this.m_gamma = c.dt * (2 * this.m_mass * this.m_dampingRatio * n + c.dt * r);
		this.m_gamma = 0 != this.m_gamma ? 1 / this.m_gamma : 0;
		this.m_bias = e * c.dt * r * this.m_gamma;
		this.m_mass = d + this.m_gamma;
		this.m_mass = 0 != this.m_mass ? 1 / this.m_mass : 0;
	  }
	  c.warmStarting ? (this.m_impulse *= c.dtRatio, c = this.m_impulse * this.m_u.x, d = this.m_impulse * this.m_u.y, f.m_linearVelocity.x -= f.m_invMass * c, f.m_linearVelocity.y -= f.m_invMass * d, f.m_angularVelocity -= f.m_invI * (j * d - m * c), g.m_linearVelocity.x += g.m_invMass * c, g.m_linearVelocity.y += g.m_invMass * d, g.m_angularVelocity += g.m_invI * (l * d - p * c)) : this.m_impulse = 0;
	};
	n.prototype.SolveVelocityConstraints = function () {
	  var b,
		c = this.m_bodyA,
		d = this.m_bodyB;
	  b = c.m_xf.R;
	  var e = this.m_localAnchor1.x - c.m_sweep.localCenter.x,
		f = this.m_localAnchor1.y - c.m_sweep.localCenter.y,
		g = b.col1.x * e + b.col2.x * f,
		f = b.col1.y * e + b.col2.y * f,
		e = g;
	  b = d.m_xf.R;
	  var j = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
		l = this.m_localAnchor2.y - d.m_sweep.localCenter.y,
		g = b.col1.x * j + b.col2.x * l,
		l = b.col1.y * j + b.col2.y * l,
		j = g,
		g = -this.m_mass * (this.m_u.x * (d.m_linearVelocity.x + -d.m_angularVelocity * l - (c.m_linearVelocity.x + -c.m_angularVelocity * f)) + this.m_u.y * (d.m_linearVelocity.y + d.m_angularVelocity * j - (c.m_linearVelocity.y + c.m_angularVelocity * e)) + this.m_bias + this.m_gamma * this.m_impulse);
	  this.m_impulse += g;
	  b = g * this.m_u.x;
	  g *= this.m_u.y;
	  c.m_linearVelocity.x -= c.m_invMass * b;
	  c.m_linearVelocity.y -= c.m_invMass * g;
	  c.m_angularVelocity -= c.m_invI * (e * g - f * b);
	  d.m_linearVelocity.x += d.m_invMass * b;
	  d.m_linearVelocity.y += d.m_invMass * g;
	  d.m_angularVelocity += d.m_invI * (j * g - l * b);
	};
	n.prototype.SolvePositionConstraints = function () {
	  var c;
	  if (0 < this.m_frequencyHz) return !0;
	  var d = this.m_bodyA,
		f = this.m_bodyB;
	  c = d.m_xf.R;
	  var g = this.m_localAnchor1.x - d.m_sweep.localCenter.x,
		j = this.m_localAnchor1.y - d.m_sweep.localCenter.y,
		m = c.col1.x * g + c.col2.x * j,
		j = c.col1.y * g + c.col2.y * j,
		g = m;
	  c = f.m_xf.R;
	  var n = this.m_localAnchor2.x - f.m_sweep.localCenter.x,
		l = this.m_localAnchor2.y - f.m_sweep.localCenter.y,
		m = c.col1.x * n + c.col2.x * l,
		l = c.col1.y * n + c.col2.y * l,
		n = m,
		m = f.m_sweep.c.x + n - d.m_sweep.c.x - g,
		p = f.m_sweep.c.y + l - d.m_sweep.c.y - j;
	  c = Math.sqrt(m * m + p * p);
	  m /= c;
	  p /= c;
	  c -= this.m_length;
	  c = e.Clamp(c, -b.b2_maxLinearCorrection, b.b2_maxLinearCorrection);
	  var s = -this.m_mass * c;
	  this.m_u.Set(m, p);
	  m = s * this.m_u.x;
	  p = s * this.m_u.y;
	  d.m_sweep.c.x -= d.m_invMass * m;
	  d.m_sweep.c.y -= d.m_invMass * p;
	  d.m_sweep.a -= d.m_invI * (g * p - j * m);
	  f.m_sweep.c.x += f.m_invMass * m;
	  f.m_sweep.c.y += f.m_invMass * p;
	  f.m_sweep.a += f.m_invI * (n * p - l * m);
	  d.SynchronizeTransform();
	  f.SynchronizeTransform();
	  return e.Abs(c) < b.b2_linearSlop;
	};
	Box2D.inherit(m, Box2D.Dynamics.Joints.b2JointDef);
	m.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	m.b2DistanceJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	};
	m.prototype.b2DistanceJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_distanceJoint;
	  this.length = 1;
	  this.dampingRatio = this.frequencyHz = 0;
	};
	m.prototype.Initialize = function (b, c, d, e) {
	  this.bodyA = b;
	  this.bodyB = c;
	  this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
	  this.localAnchorB.SetV(this.bodyB.GetLocalPoint(e));
	  b = e.x - d.x;
	  d = e.y - d.y;
	  this.length = Math.sqrt(b * b + d * d);
	  this.dampingRatio = this.frequencyHz = 0;
	};
	Box2D.inherit(g, Box2D.Dynamics.Joints.b2Joint);
	g.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	g.b2FrictionJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_localAnchorA = new f();
	  this.m_localAnchorB = new f();
	  this.m_linearMass = new c();
	  this.m_linearImpulse = new f();
	};
	g.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchorA);
	};
	g.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchorB);
	};
	g.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_linearImpulse.x, b * this.m_linearImpulse.y);
	};
	g.prototype.GetReactionTorque = function (b) {
	  void 0 === b && (b = 0);
	  return b * this.m_angularImpulse;
	};
	g.prototype.SetMaxForce = function (b) {
	  void 0 === b && (b = 0);
	  this.m_maxForce = b;
	};
	g.prototype.GetMaxForce = function () {
	  return this.m_maxForce;
	};
	g.prototype.SetMaxTorque = function (b) {
	  void 0 === b && (b = 0);
	  this.m_maxTorque = b;
	};
	g.prototype.GetMaxTorque = function () {
	  return this.m_maxTorque;
	};
	g.prototype.b2FrictionJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_localAnchorA.SetV(b.localAnchorA);
	  this.m_localAnchorB.SetV(b.localAnchorB);
	  this.m_linearMass.SetZero();
	  this.m_angularMass = 0;
	  this.m_linearImpulse.SetZero();
	  this.m_angularImpulse = 0;
	  this.m_maxForce = b.maxForce;
	  this.m_maxTorque = b.maxTorque;
	};
	g.prototype.InitVelocityConstraints = function (b) {
	  var d,
		e = 0,
		f = this.m_bodyA,
		g = this.m_bodyB;
	  d = f.m_xf.R;
	  var j = this.m_localAnchorA.x - f.m_sweep.localCenter.x,
		m = this.m_localAnchorA.y - f.m_sweep.localCenter.y,
		e = d.col1.x * j + d.col2.x * m,
		m = d.col1.y * j + d.col2.y * m,
		j = e;
	  d = g.m_xf.R;
	  var l = this.m_localAnchorB.x - g.m_sweep.localCenter.x,
		p = this.m_localAnchorB.y - g.m_sweep.localCenter.y,
		e = d.col1.x * l + d.col2.x * p,
		p = d.col1.y * l + d.col2.y * p,
		l = e;
	  d = f.m_invMass;
	  var e = g.m_invMass,
		n = f.m_invI,
		r = g.m_invI,
		s = new c();
	  s.col1.x = d + e;
	  s.col2.x = 0;
	  s.col1.y = 0;
	  s.col2.y = d + e;
	  s.col1.x += n * m * m;
	  s.col2.x += -n * j * m;
	  s.col1.y += -n * j * m;
	  s.col2.y += n * j * j;
	  s.col1.x += r * p * p;
	  s.col2.x += -r * l * p;
	  s.col1.y += -r * l * p;
	  s.col2.y += r * l * l;
	  s.GetInverse(this.m_linearMass);
	  this.m_angularMass = n + r;
	  0 < this.m_angularMass && (this.m_angularMass = 1 / this.m_angularMass);
	  b.warmStarting ? (this.m_linearImpulse.x *= b.dtRatio, this.m_linearImpulse.y *= b.dtRatio, this.m_angularImpulse *= b.dtRatio, b = this.m_linearImpulse, f.m_linearVelocity.x -= d * b.x, f.m_linearVelocity.y -= d * b.y, f.m_angularVelocity -= n * (j * b.y - m * b.x + this.m_angularImpulse), g.m_linearVelocity.x += e * b.x, g.m_linearVelocity.y += e * b.y, g.m_angularVelocity += r * (l * b.y - p * b.x + this.m_angularImpulse)) : (this.m_linearImpulse.SetZero(), this.m_angularImpulse = 0);
	};
	g.prototype.SolveVelocityConstraints = function (b) {
	  var c,
		d = 0,
		g = this.m_bodyA,
		j = this.m_bodyB,
		m = g.m_linearVelocity,
		n = g.m_angularVelocity,
		l = j.m_linearVelocity,
		p = j.m_angularVelocity,
		s = g.m_invMass,
		r = j.m_invMass,
		u = g.m_invI,
		B = j.m_invI;
	  c = g.m_xf.R;
	  var A = this.m_localAnchorA.x - g.m_sweep.localCenter.x,
		D = this.m_localAnchorA.y - g.m_sweep.localCenter.y,
		d = c.col1.x * A + c.col2.x * D,
		D = c.col1.y * A + c.col2.y * D,
		A = d;
	  c = j.m_xf.R;
	  var C = this.m_localAnchorB.x - j.m_sweep.localCenter.x,
		F = this.m_localAnchorB.y - j.m_sweep.localCenter.y,
		d = c.col1.x * C + c.col2.x * F,
		F = c.col1.y * C + c.col2.y * F,
		C = d,
		d = -this.m_angularMass * (p - n),
		G = this.m_angularImpulse;
	  c = b.dt * this.m_maxTorque;
	  this.m_angularImpulse = e.Clamp(this.m_angularImpulse + d, -c, c);
	  d = this.m_angularImpulse - G;
	  n -= u * d;
	  p += B * d;
	  c = e.MulMV(this.m_linearMass, new f(-(l.x - p * F - m.x + n * D), -(l.y + p * C - m.y - n * A)));
	  d = this.m_linearImpulse.Copy();
	  this.m_linearImpulse.Add(c);
	  c = b.dt * this.m_maxForce;
	  this.m_linearImpulse.LengthSquared() > c * c && (this.m_linearImpulse.Normalize(), this.m_linearImpulse.Multiply(c));
	  c = e.SubtractVV(this.m_linearImpulse, d);
	  m.x -= s * c.x;
	  m.y -= s * c.y;
	  n -= u * (A * c.y - D * c.x);
	  l.x += r * c.x;
	  l.y += r * c.y;
	  p += B * (C * c.y - F * c.x);
	  g.m_angularVelocity = n;
	  j.m_angularVelocity = p;
	};
	g.prototype.SolvePositionConstraints = function () {
	  return !0;
	};
	Box2D.inherit(s, Box2D.Dynamics.Joints.b2JointDef);
	s.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	s.b2FrictionJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	};
	s.prototype.b2FrictionJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_frictionJoint;
	  this.maxTorque = this.maxForce = 0;
	};
	s.prototype.Initialize = function (b, c, d) {
	  this.bodyA = b;
	  this.bodyB = c;
	  this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
	  this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
	};
	Box2D.inherit(A, Box2D.Dynamics.Joints.b2Joint);
	A.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	A.b2GearJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_groundAnchor1 = new f();
	  this.m_groundAnchor2 = new f();
	  this.m_localAnchor1 = new f();
	  this.m_localAnchor2 = new f();
	  this.m_J = new C();
	};
	A.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
	};
	A.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
	};
	A.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_impulse * this.m_J.linearB.x, b * this.m_impulse * this.m_J.linearB.y);
	};
	A.prototype.GetReactionTorque = function (b) {
	  void 0 === b && (b = 0);
	  var c = this.m_bodyB.m_xf.R,
		d = this.m_localAnchor1.x - this.m_bodyB.m_sweep.localCenter.x,
		e = this.m_localAnchor1.y - this.m_bodyB.m_sweep.localCenter.y,
		f = c.col1.x * d + c.col2.x * e,
		e = c.col1.y * d + c.col2.y * e;
	  return b * (this.m_impulse * this.m_J.angularB - f * this.m_impulse * this.m_J.linearB.y + e * this.m_impulse * this.m_J.linearB.x);
	};
	A.prototype.GetRatio = function () {
	  return this.m_ratio;
	};
	A.prototype.SetRatio = function (b) {
	  void 0 === b && (b = 0);
	  this.m_ratio = b;
	};
	A.prototype.b2GearJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  var c = parseInt(b.joint1.m_type),
		d = parseInt(b.joint2.m_type);
	  this.m_prismatic2 = this.m_revolute2 = this.m_prismatic1 = this.m_revolute1 = null;
	  var e = 0,
		f = 0;
	  this.m_ground1 = b.joint1.GetBodyA();
	  this.m_bodyA = b.joint1.GetBodyB();
	  c == D.e_revoluteJoint ? (this.m_revolute1 = b.joint1 instanceof Q ? b.joint1 : null, this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1), this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2), e = this.m_revolute1.GetJointAngle()) : (this.m_prismatic1 = b.joint1 instanceof P ? b.joint1 : null, this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1), this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2), e = this.m_prismatic1.GetJointTranslation());
	  this.m_ground2 = b.joint2.GetBodyA();
	  this.m_bodyB = b.joint2.GetBodyB();
	  d == D.e_revoluteJoint ? (this.m_revolute2 = b.joint2 instanceof Q ? b.joint2 : null, this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1), this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2), f = this.m_revolute2.GetJointAngle()) : (this.m_prismatic2 = b.joint2 instanceof P ? b.joint2 : null, this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1), this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2), f = this.m_prismatic2.GetJointTranslation());
	  this.m_ratio = b.ratio;
	  this.m_constant = e + this.m_ratio * f;
	  this.m_impulse = 0;
	};
	A.prototype.InitVelocityConstraints = function (b) {
	  var c = this.m_ground1,
		d = this.m_ground2,
		e = this.m_bodyA,
		f = this.m_bodyB,
		g = 0,
		j = 0,
		l = 0,
		m = 0,
		n = 0,
		r = 0;
	  this.m_J.SetZero();
	  this.m_revolute1 ? (this.m_J.angularA = -1, r += e.m_invI) : (c = c.m_xf.R, j = this.m_prismatic1.m_localXAxis1, g = c.col1.x * j.x + c.col2.x * j.y, j = c.col1.y * j.x + c.col2.y * j.y, c = e.m_xf.R, l = this.m_localAnchor1.x - e.m_sweep.localCenter.x, m = this.m_localAnchor1.y - e.m_sweep.localCenter.y, n = c.col1.x * l + c.col2.x * m, m = c.col1.y * l + c.col2.y * m, l = n * j - m * g, this.m_J.linearA.Set(-g, -j), this.m_J.angularA = -l, r += e.m_invMass + e.m_invI * l * l);
	  this.m_revolute2 ? (this.m_J.angularB = -this.m_ratio, r += this.m_ratio * this.m_ratio * f.m_invI) : (c = d.m_xf.R, j = this.m_prismatic2.m_localXAxis1, g = c.col1.x * j.x + c.col2.x * j.y, j = c.col1.y * j.x + c.col2.y * j.y, c = f.m_xf.R, l = this.m_localAnchor2.x - f.m_sweep.localCenter.x, m = this.m_localAnchor2.y - f.m_sweep.localCenter.y, n = c.col1.x * l + c.col2.x * m, m = c.col1.y * l + c.col2.y * m, l = n * j - m * g, this.m_J.linearB.Set(-this.m_ratio * g, -this.m_ratio * j), this.m_J.angularB = -this.m_ratio * l, r += this.m_ratio * this.m_ratio * (f.m_invMass + f.m_invI * l * l));
	  this.m_mass = 0 < r ? 1 / r : 0;
	  b.warmStarting ? (e.m_linearVelocity.x += e.m_invMass * this.m_impulse * this.m_J.linearA.x, e.m_linearVelocity.y += e.m_invMass * this.m_impulse * this.m_J.linearA.y, e.m_angularVelocity += e.m_invI * this.m_impulse * this.m_J.angularA, f.m_linearVelocity.x += f.m_invMass * this.m_impulse * this.m_J.linearB.x, f.m_linearVelocity.y += f.m_invMass * this.m_impulse * this.m_J.linearB.y, f.m_angularVelocity += f.m_invI * this.m_impulse * this.m_J.angularB) : this.m_impulse = 0;
	};
	A.prototype.SolveVelocityConstraints = function () {
	  var b = this.m_bodyA,
		c = this.m_bodyB,
		d = -this.m_mass * this.m_J.Compute(b.m_linearVelocity, b.m_angularVelocity, c.m_linearVelocity, c.m_angularVelocity);
	  this.m_impulse += d;
	  b.m_linearVelocity.x += b.m_invMass * d * this.m_J.linearA.x;
	  b.m_linearVelocity.y += b.m_invMass * d * this.m_J.linearA.y;
	  b.m_angularVelocity += b.m_invI * d * this.m_J.angularA;
	  c.m_linearVelocity.x += c.m_invMass * d * this.m_J.linearB.x;
	  c.m_linearVelocity.y += c.m_invMass * d * this.m_J.linearB.y;
	  c.m_angularVelocity += c.m_invI * d * this.m_J.angularB;
	};
	A.prototype.SolvePositionConstraints = function () {
	  var c = this.m_bodyA,
		d = this.m_bodyB,
		e = 0,
		f = 0,
		e = this.m_revolute1 ? this.m_revolute1.GetJointAngle() : this.m_prismatic1.GetJointTranslation(),
		f = this.m_revolute2 ? this.m_revolute2.GetJointAngle() : this.m_prismatic2.GetJointTranslation(),
		e = -this.m_mass * (this.m_constant - (e + this.m_ratio * f));
	  c.m_sweep.c.x += c.m_invMass * e * this.m_J.linearA.x;
	  c.m_sweep.c.y += c.m_invMass * e * this.m_J.linearA.y;
	  c.m_sweep.a += c.m_invI * e * this.m_J.angularA;
	  d.m_sweep.c.x += d.m_invMass * e * this.m_J.linearB.x;
	  d.m_sweep.c.y += d.m_invMass * e * this.m_J.linearB.y;
	  d.m_sweep.a += d.m_invI * e * this.m_J.angularB;
	  c.SynchronizeTransform();
	  d.SynchronizeTransform();
	  return 0 < b.b2_linearSlop;
	};
	Box2D.inherit(B, Box2D.Dynamics.Joints.b2JointDef);
	B.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	B.b2GearJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	};
	B.prototype.b2GearJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_gearJoint;
	  this.joint2 = this.joint1 = null;
	  this.ratio = 1;
	};
	C.b2Jacobian = function () {
	  this.linearA = new f();
	  this.linearB = new f();
	};
	C.prototype.SetZero = function () {
	  this.linearA.SetZero();
	  this.angularA = 0;
	  this.linearB.SetZero();
	  this.angularB = 0;
	};
	C.prototype.Set = function (b, c, d, e) {
	  void 0 === c && (c = 0);
	  void 0 === e && (e = 0);
	  this.linearA.SetV(b);
	  this.angularA = c;
	  this.linearB.SetV(d);
	  this.angularB = e;
	};
	C.prototype.Compute = function (b, c, d, e) {
	  void 0 === c && (c = 0);
	  void 0 === e && (e = 0);
	  return this.linearA.x * b.x + this.linearA.y * b.y + this.angularA * c + (this.linearB.x * d.x + this.linearB.y * d.y) + this.angularB * e;
	};
	D.b2Joint = function () {
	  this.m_edgeA = new G();
	  this.m_edgeB = new G();
	  this.m_localCenterA = new f();
	  this.m_localCenterB = new f();
	};
	D.prototype.GetType = function () {
	  return this.m_type;
	};
	D.prototype.GetAnchorA = function () {
	  return null;
	};
	D.prototype.GetAnchorB = function () {
	  return null;
	};
	D.prototype.GetReactionForce = function () {
	  return null;
	};
	D.prototype.GetReactionTorque = function () {
	  return 0;
	};
	D.prototype.GetBodyA = function () {
	  return this.m_bodyA;
	};
	D.prototype.GetBodyB = function () {
	  return this.m_bodyB;
	};
	D.prototype.GetNext = function () {
	  return this.m_next;
	};
	D.prototype.GetUserData = function () {
	  return this.m_userData;
	};
	D.prototype.SetUserData = function (b) {
	  this.m_userData = b;
	};
	D.prototype.IsActive = function () {
	  return this.m_bodyA.IsActive() && this.m_bodyB.IsActive();
	};
	D.Create = function (b) {
	  var c = null;
	  switch (b.type) {
		case D.e_distanceJoint:
		  c = new n(b instanceof m ? b : null);
		  break;
		case D.e_mouseJoint:
		  c = new M(b instanceof N ? b : null);
		  break;
		case D.e_prismaticJoint:
		  c = new P(b instanceof S ? b : null);
		  break;
		case D.e_revoluteJoint:
		  c = new Q(b instanceof R ? b : null);
		  break;
		case D.e_pulleyJoint:
		  c = new K(b instanceof ha ? b : null);
		  break;
		case D.e_gearJoint:
		  c = new A(b instanceof B ? b : null);
		  break;
		case D.e_lineJoint:
		  c = new u(b instanceof H ? b : null);
		  break;
		case D.e_weldJoint:
		  c = new ca(b instanceof W ? b : null);
		  break;
		case D.e_frictionJoint:
		  c = new g(b instanceof s ? b : null);
	  }
	  return c;
	};
	D.Destroy = function () {};
	D.prototype.b2Joint = function (c) {
	  b.b2Assert(c.bodyA != c.bodyB);
	  this.m_type = c.type;
	  this.m_next = this.m_prev = null;
	  this.m_bodyA = c.bodyA;
	  this.m_bodyB = c.bodyB;
	  this.m_collideConnected = c.collideConnected;
	  this.m_islandFlag = !1;
	  this.m_userData = c.userData;
	};
	D.prototype.InitVelocityConstraints = function () {};
	D.prototype.SolveVelocityConstraints = function () {};
	D.prototype.FinalizeVelocityConstraints = function () {};
	D.prototype.SolvePositionConstraints = function () {
	  return !1;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.Joints.b2Joint.e_unknownJoint = 0;
	  Box2D.Dynamics.Joints.b2Joint.e_revoluteJoint = 1;
	  Box2D.Dynamics.Joints.b2Joint.e_prismaticJoint = 2;
	  Box2D.Dynamics.Joints.b2Joint.e_distanceJoint = 3;
	  Box2D.Dynamics.Joints.b2Joint.e_pulleyJoint = 4;
	  Box2D.Dynamics.Joints.b2Joint.e_mouseJoint = 5;
	  Box2D.Dynamics.Joints.b2Joint.e_gearJoint = 6;
	  Box2D.Dynamics.Joints.b2Joint.e_lineJoint = 7;
	  Box2D.Dynamics.Joints.b2Joint.e_weldJoint = 8;
	  Box2D.Dynamics.Joints.b2Joint.e_frictionJoint = 9;
	  Box2D.Dynamics.Joints.b2Joint.e_inactiveLimit = 0;
	  Box2D.Dynamics.Joints.b2Joint.e_atLowerLimit = 1;
	  Box2D.Dynamics.Joints.b2Joint.e_atUpperLimit = 2;
	  Box2D.Dynamics.Joints.b2Joint.e_equalLimits = 3;
	});
	F.b2JointDef = function () {};
	F.prototype.b2JointDef = function () {
	  this.type = D.e_unknownJoint;
	  this.bodyB = this.bodyA = this.userData = null;
	  this.collideConnected = !1;
	};
	G.b2JointEdge = function () {};
	Box2D.inherit(u, Box2D.Dynamics.Joints.b2Joint);
	u.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	u.b2LineJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_localAnchor1 = new f();
	  this.m_localAnchor2 = new f();
	  this.m_localXAxis1 = new f();
	  this.m_localYAxis1 = new f();
	  this.m_axis = new f();
	  this.m_perp = new f();
	  this.m_K = new c();
	  this.m_impulse = new f();
	};
	u.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
	};
	u.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
	};
	u.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.x), b * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.y));
	};
	u.prototype.GetReactionTorque = function (b) {
	  void 0 === b && (b = 0);
	  return b * this.m_impulse.y;
	};
	u.prototype.GetJointTranslation = function () {
	  var b = this.m_bodyA,
		c = this.m_bodyB,
		d = b.GetWorldPoint(this.m_localAnchor1),
		e = c.GetWorldPoint(this.m_localAnchor2),
		c = e.x - d.x,
		d = e.y - d.y,
		b = b.GetWorldVector(this.m_localXAxis1);
	  return b.x * c + b.y * d;
	};
	u.prototype.GetJointSpeed = function () {
	  var b = this.m_bodyA,
		c = this.m_bodyB,
		d;
	  d = b.m_xf.R;
	  var e = this.m_localAnchor1.x - b.m_sweep.localCenter.x,
		f = this.m_localAnchor1.y - b.m_sweep.localCenter.y,
		g = d.col1.x * e + d.col2.x * f,
		f = d.col1.y * e + d.col2.y * f,
		e = g;
	  d = c.m_xf.R;
	  var j = this.m_localAnchor2.x - c.m_sweep.localCenter.x,
		l = this.m_localAnchor2.y - c.m_sweep.localCenter.y,
		g = d.col1.x * j + d.col2.x * l,
		l = d.col1.y * j + d.col2.y * l,
		j = g;
	  d = c.m_sweep.c.x + j - (b.m_sweep.c.x + e);
	  var g = c.m_sweep.c.y + l - (b.m_sweep.c.y + f),
		m = b.GetWorldVector(this.m_localXAxis1),
		n = b.m_linearVelocity,
		r = c.m_linearVelocity,
		b = b.m_angularVelocity,
		c = c.m_angularVelocity;
	  return d * -b * m.y + g * b * m.x + (m.x * (r.x + -c * l - n.x - -b * f) + m.y * (r.y + c * j - n.y - b * e));
	};
	u.prototype.IsLimitEnabled = function () {
	  return this.m_enableLimit;
	};
	u.prototype.EnableLimit = function (b) {
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_enableLimit = b;
	};
	u.prototype.GetLowerLimit = function () {
	  return this.m_lowerTranslation;
	};
	u.prototype.GetUpperLimit = function () {
	  return this.m_upperTranslation;
	};
	u.prototype.SetLimits = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_lowerTranslation = b;
	  this.m_upperTranslation = c;
	};
	u.prototype.IsMotorEnabled = function () {
	  return this.m_enableMotor;
	};
	u.prototype.EnableMotor = function (b) {
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_enableMotor = b;
	};
	u.prototype.SetMotorSpeed = function (b) {
	  void 0 === b && (b = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_motorSpeed = b;
	};
	u.prototype.GetMotorSpeed = function () {
	  return this.m_motorSpeed;
	};
	u.prototype.SetMaxMotorForce = function (b) {
	  void 0 === b && (b = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_maxMotorForce = b;
	};
	u.prototype.GetMaxMotorForce = function () {
	  return this.m_maxMotorForce;
	};
	u.prototype.GetMotorForce = function () {
	  return this.m_motorImpulse;
	};
	u.prototype.b2LineJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_localAnchor1.SetV(b.localAnchorA);
	  this.m_localAnchor2.SetV(b.localAnchorB);
	  this.m_localXAxis1.SetV(b.localAxisA);
	  this.m_localYAxis1.x = -this.m_localXAxis1.y;
	  this.m_localYAxis1.y = this.m_localXAxis1.x;
	  this.m_impulse.SetZero();
	  this.m_motorImpulse = this.m_motorMass = 0;
	  this.m_lowerTranslation = b.lowerTranslation;
	  this.m_upperTranslation = b.upperTranslation;
	  this.m_maxMotorForce = b.maxMotorForce;
	  this.m_motorSpeed = b.motorSpeed;
	  this.m_enableLimit = b.enableLimit;
	  this.m_enableMotor = b.enableMotor;
	  this.m_limitState = D.e_inactiveLimit;
	  this.m_axis.SetZero();
	  this.m_perp.SetZero();
	};
	u.prototype.InitVelocityConstraints = function (c) {
	  var d = this.m_bodyA,
		f = this.m_bodyB,
		g,
		j = 0;
	  this.m_localCenterA.SetV(d.GetLocalCenter());
	  this.m_localCenterB.SetV(f.GetLocalCenter());
	  var m = d.GetTransform();
	  f.GetTransform();
	  g = d.m_xf.R;
	  var n = this.m_localAnchor1.x - this.m_localCenterA.x,
		l = this.m_localAnchor1.y - this.m_localCenterA.y,
		j = g.col1.x * n + g.col2.x * l,
		l = g.col1.y * n + g.col2.y * l,
		n = j;
	  g = f.m_xf.R;
	  var p = this.m_localAnchor2.x - this.m_localCenterB.x,
		s = this.m_localAnchor2.y - this.m_localCenterB.y,
		j = g.col1.x * p + g.col2.x * s,
		s = g.col1.y * p + g.col2.y * s,
		p = j;
	  g = f.m_sweep.c.x + p - d.m_sweep.c.x - n;
	  j = f.m_sweep.c.y + s - d.m_sweep.c.y - l;
	  this.m_invMassA = d.m_invMass;
	  this.m_invMassB = f.m_invMass;
	  this.m_invIA = d.m_invI;
	  this.m_invIB = f.m_invI;
	  this.m_axis.SetV(e.MulMV(m.R, this.m_localXAxis1));
	  this.m_a1 = (g + n) * this.m_axis.y - (j + l) * this.m_axis.x;
	  this.m_a2 = p * this.m_axis.y - s * this.m_axis.x;
	  this.m_motorMass = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_a1 * this.m_a1 + this.m_invIB * this.m_a2 * this.m_a2;
	  this.m_motorMass = this.m_motorMass > Number.MIN_VALUE ? 1 / this.m_motorMass : 0;
	  this.m_perp.SetV(e.MulMV(m.R, this.m_localYAxis1));
	  this.m_s1 = (g + n) * this.m_perp.y - (j + l) * this.m_perp.x;
	  this.m_s2 = p * this.m_perp.y - s * this.m_perp.x;
	  m = this.m_invMassA;
	  n = this.m_invMassB;
	  l = this.m_invIA;
	  p = this.m_invIB;
	  this.m_K.col1.x = m + n + l * this.m_s1 * this.m_s1 + p * this.m_s2 * this.m_s2;
	  this.m_K.col1.y = l * this.m_s1 * this.m_a1 + p * this.m_s2 * this.m_a2;
	  this.m_K.col2.x = this.m_K.col1.y;
	  this.m_K.col2.y = m + n + l * this.m_a1 * this.m_a1 + p * this.m_a2 * this.m_a2;
	  this.m_enableLimit ? (g = this.m_axis.x * g + this.m_axis.y * j, e.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * b.b2_linearSlop ? this.m_limitState = D.e_equalLimits : g <= this.m_lowerTranslation ? this.m_limitState != D.e_atLowerLimit && (this.m_limitState = D.e_atLowerLimit, this.m_impulse.y = 0) : g >= this.m_upperTranslation ? this.m_limitState != D.e_atUpperLimit && (this.m_limitState = D.e_atUpperLimit, this.m_impulse.y = 0) : (this.m_limitState = D.e_inactiveLimit, this.m_impulse.y = 0)) : this.m_limitState = D.e_inactiveLimit;
	  !1 == this.m_enableMotor && (this.m_motorImpulse = 0);
	  c.warmStarting ? (this.m_impulse.x *= c.dtRatio, this.m_impulse.y *= c.dtRatio, this.m_motorImpulse *= c.dtRatio, c = this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.x, g = this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.y, j = this.m_impulse.x * this.m_s1 + (this.m_motorImpulse + this.m_impulse.y) * this.m_a1, m = this.m_impulse.x * this.m_s2 + (this.m_motorImpulse + this.m_impulse.y) * this.m_a2, d.m_linearVelocity.x -= this.m_invMassA * c, d.m_linearVelocity.y -= this.m_invMassA * g, d.m_angularVelocity -= this.m_invIA * j, f.m_linearVelocity.x += this.m_invMassB * c, f.m_linearVelocity.y += this.m_invMassB * g, f.m_angularVelocity += this.m_invIB * m) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
	};
	u.prototype.SolveVelocityConstraints = function (b) {
	  var c = this.m_bodyA,
		d = this.m_bodyB,
		g = c.m_linearVelocity,
		j = c.m_angularVelocity,
		m = d.m_linearVelocity,
		n = d.m_angularVelocity,
		l = 0,
		p = 0,
		s = 0,
		r = 0;
	  this.m_enableMotor && this.m_limitState != D.e_equalLimits && (r = this.m_motorMass * (this.m_motorSpeed - (this.m_axis.x * (m.x - g.x) + this.m_axis.y * (m.y - g.y) + this.m_a2 * n - this.m_a1 * j)), l = this.m_motorImpulse, p = b.dt * this.m_maxMotorForce, this.m_motorImpulse = e.Clamp(this.m_motorImpulse + r, -p, p), r = this.m_motorImpulse - l, l = r * this.m_axis.x, p = r * this.m_axis.y, s = r * this.m_a1, r *= this.m_a2, g.x -= this.m_invMassA * l, g.y -= this.m_invMassA * p, j -= this.m_invIA * s, m.x += this.m_invMassB * l, m.y += this.m_invMassB * p, n += this.m_invIB * r);
	  p = this.m_perp.x * (m.x - g.x) + this.m_perp.y * (m.y - g.y) + this.m_s2 * n - this.m_s1 * j;
	  this.m_enableLimit && this.m_limitState != D.e_inactiveLimit ? (s = this.m_axis.x * (m.x - g.x) + this.m_axis.y * (m.y - g.y) + this.m_a2 * n - this.m_a1 * j, l = this.m_impulse.Copy(), b = this.m_K.Solve(new f(), -p, -s), this.m_impulse.Add(b), this.m_limitState == D.e_atLowerLimit ? this.m_impulse.y = e.Max(this.m_impulse.y, 0) : this.m_limitState == D.e_atUpperLimit && (this.m_impulse.y = e.Min(this.m_impulse.y, 0)), p = -p - (this.m_impulse.y - l.y) * this.m_K.col2.x, s = 0 != this.m_K.col1.x ? p / this.m_K.col1.x + l.x : l.x, this.m_impulse.x = s, b.x = this.m_impulse.x - l.x, b.y = this.m_impulse.y - l.y, l = b.x * this.m_perp.x + b.y * this.m_axis.x, p = b.x * this.m_perp.y + b.y * this.m_axis.y, s = b.x * this.m_s1 + b.y * this.m_a1, r = b.x * this.m_s2 + b.y * this.m_a2) : (b = 0 != this.m_K.col1.x ? -p / this.m_K.col1.x : 0, this.m_impulse.x += b, l = b * this.m_perp.x, p = b * this.m_perp.y, s = b * this.m_s1, r = b * this.m_s2);
	  g.x -= this.m_invMassA * l;
	  g.y -= this.m_invMassA * p;
	  j -= this.m_invIA * s;
	  m.x += this.m_invMassB * l;
	  m.y += this.m_invMassB * p;
	  n += this.m_invIB * r;
	  c.m_linearVelocity.SetV(g);
	  c.m_angularVelocity = j;
	  d.m_linearVelocity.SetV(m);
	  d.m_angularVelocity = n;
	};
	u.prototype.SolvePositionConstraints = function () {
	  var d = this.m_bodyA,
		g = this.m_bodyB,
		j = d.m_sweep.c,
		m = d.m_sweep.a,
		n = g.m_sweep.c,
		s = g.m_sweep.a,
		u,
		l = 0,
		p = 0,
		B = 0,
		r = 0,
		A = 0,
		D = 0,
		p = !1,
		C = 0,
		F = c.FromAngle(m),
		B = c.FromAngle(s);
	  u = F;
	  var D = this.m_localAnchor1.x - this.m_localCenterA.x,
		G = this.m_localAnchor1.y - this.m_localCenterA.y,
		l = u.col1.x * D + u.col2.x * G,
		G = u.col1.y * D + u.col2.y * G,
		D = l;
	  u = B;
	  B = this.m_localAnchor2.x - this.m_localCenterB.x;
	  r = this.m_localAnchor2.y - this.m_localCenterB.y;
	  l = u.col1.x * B + u.col2.x * r;
	  r = u.col1.y * B + u.col2.y * r;
	  B = l;
	  u = n.x + B - j.x - D;
	  l = n.y + r - j.y - G;
	  if (this.m_enableLimit) {
		this.m_axis = e.MulMV(F, this.m_localXAxis1);
		this.m_a1 = (u + D) * this.m_axis.y - (l + G) * this.m_axis.x;
		this.m_a2 = B * this.m_axis.y - r * this.m_axis.x;
		var H = this.m_axis.x * u + this.m_axis.y * l;
		e.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * b.b2_linearSlop ? (C = e.Clamp(H, -b.b2_maxLinearCorrection, b.b2_maxLinearCorrection), A = e.Abs(H), p = !0) : H <= this.m_lowerTranslation ? (C = e.Clamp(H - this.m_lowerTranslation + b.b2_linearSlop, -b.b2_maxLinearCorrection, 0), A = this.m_lowerTranslation - H, p = !0) : H >= this.m_upperTranslation && (C = e.Clamp(H - this.m_upperTranslation + b.b2_linearSlop, 0, b.b2_maxLinearCorrection), A = H - this.m_upperTranslation, p = !0);
	  }
	  this.m_perp = e.MulMV(F, this.m_localYAxis1);
	  this.m_s1 = (u + D) * this.m_perp.y - (l + G) * this.m_perp.x;
	  this.m_s2 = B * this.m_perp.y - r * this.m_perp.x;
	  F = new f();
	  G = this.m_perp.x * u + this.m_perp.y * l;
	  A = e.Max(A, e.Abs(G));
	  D = 0;
	  p ? (p = this.m_invMassA, B = this.m_invMassB, r = this.m_invIA, u = this.m_invIB, this.m_K.col1.x = p + B + r * this.m_s1 * this.m_s1 + u * this.m_s2 * this.m_s2, this.m_K.col1.y = r * this.m_s1 * this.m_a1 + u * this.m_s2 * this.m_a2, this.m_K.col2.x = this.m_K.col1.y, this.m_K.col2.y = p + B + r * this.m_a1 * this.m_a1 + u * this.m_a2 * this.m_a2, this.m_K.Solve(F, -G, -C)) : (p = this.m_invMassA, B = this.m_invMassB, r = this.m_invIA, u = this.m_invIB, C = p + B + r * this.m_s1 * this.m_s1 + u * this.m_s2 * this.m_s2, F.x = 0 != C ? -G / C : 0, F.y = 0);
	  C = F.x * this.m_perp.x + F.y * this.m_axis.x;
	  p = F.x * this.m_perp.y + F.y * this.m_axis.y;
	  G = F.x * this.m_s1 + F.y * this.m_a1;
	  F = F.x * this.m_s2 + F.y * this.m_a2;
	  j.x -= this.m_invMassA * C;
	  j.y -= this.m_invMassA * p;
	  m -= this.m_invIA * G;
	  n.x += this.m_invMassB * C;
	  n.y += this.m_invMassB * p;
	  s += this.m_invIB * F;
	  d.m_sweep.a = m;
	  g.m_sweep.a = s;
	  d.SynchronizeTransform();
	  g.SynchronizeTransform();
	  return A <= b.b2_linearSlop && D <= b.b2_angularSlop;
	};
	Box2D.inherit(H, Box2D.Dynamics.Joints.b2JointDef);
	H.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	H.b2LineJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	  this.localAxisA = new f();
	};
	H.prototype.b2LineJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_lineJoint;
	  this.localAxisA.Set(1, 0);
	  this.enableLimit = !1;
	  this.upperTranslation = this.lowerTranslation = 0;
	  this.enableMotor = !1;
	  this.motorSpeed = this.maxMotorForce = 0;
	};
	H.prototype.Initialize = function (b, c, d, e) {
	  this.bodyA = b;
	  this.bodyB = c;
	  this.localAnchorA = this.bodyA.GetLocalPoint(d);
	  this.localAnchorB = this.bodyB.GetLocalPoint(d);
	  this.localAxisA = this.bodyA.GetLocalVector(e);
	};
	Box2D.inherit(M, Box2D.Dynamics.Joints.b2Joint);
	M.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	M.b2MouseJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.K = new c();
	  this.K1 = new c();
	  this.K2 = new c();
	  this.m_localAnchor = new f();
	  this.m_target = new f();
	  this.m_impulse = new f();
	  this.m_mass = new c();
	  this.m_C = new f();
	};
	M.prototype.GetAnchorA = function () {
	  return this.m_target;
	};
	M.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor);
	};
	M.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_impulse.x, b * this.m_impulse.y);
	};
	M.prototype.GetReactionTorque = function () {
	  return 0;
	};
	M.prototype.GetTarget = function () {
	  return this.m_target;
	};
	M.prototype.SetTarget = function (b) {
	  !1 == this.m_bodyB.IsAwake() && this.m_bodyB.SetAwake(!0);
	  this.m_target = b;
	};
	M.prototype.GetMaxForce = function () {
	  return this.m_maxForce;
	};
	M.prototype.SetMaxForce = function (b) {
	  void 0 === b && (b = 0);
	  this.m_maxForce = b;
	};
	M.prototype.GetFrequency = function () {
	  return this.m_frequencyHz;
	};
	M.prototype.SetFrequency = function (b) {
	  void 0 === b && (b = 0);
	  this.m_frequencyHz = b;
	};
	M.prototype.GetDampingRatio = function () {
	  return this.m_dampingRatio;
	};
	M.prototype.SetDampingRatio = function (b) {
	  void 0 === b && (b = 0);
	  this.m_dampingRatio = b;
	};
	M.prototype.b2MouseJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_target.SetV(b.target);
	  var c = this.m_target.x - this.m_bodyB.m_xf.position.x,
		d = this.m_target.y - this.m_bodyB.m_xf.position.y,
		e = this.m_bodyB.m_xf.R;
	  this.m_localAnchor.x = c * e.col1.x + d * e.col1.y;
	  this.m_localAnchor.y = c * e.col2.x + d * e.col2.y;
	  this.m_maxForce = b.maxForce;
	  this.m_impulse.SetZero();
	  this.m_frequencyHz = b.frequencyHz;
	  this.m_dampingRatio = b.dampingRatio;
	  this.m_gamma = this.m_beta = 0;
	};
	M.prototype.InitVelocityConstraints = function (b) {
	  var c = this.m_bodyB,
		d = c.GetMass(),
		e = 2 * Math.PI * this.m_frequencyHz,
		f = d * e * e;
	  this.m_gamma = b.dt * (2 * d * this.m_dampingRatio * e + b.dt * f);
	  this.m_gamma = 0 != this.m_gamma ? 1 / this.m_gamma : 0;
	  this.m_beta = b.dt * f * this.m_gamma;
	  var f = c.m_xf.R,
		d = this.m_localAnchor.x - c.m_sweep.localCenter.x,
		e = this.m_localAnchor.y - c.m_sweep.localCenter.y,
		g = f.col1.x * d + f.col2.x * e,
		e = f.col1.y * d + f.col2.y * e,
		d = g,
		f = c.m_invMass,
		g = c.m_invI;
	  this.K1.col1.x = f;
	  this.K1.col2.x = 0;
	  this.K1.col1.y = 0;
	  this.K1.col2.y = f;
	  this.K2.col1.x = g * e * e;
	  this.K2.col2.x = -g * d * e;
	  this.K2.col1.y = -g * d * e;
	  this.K2.col2.y = g * d * d;
	  this.K.SetM(this.K1);
	  this.K.AddM(this.K2);
	  this.K.col1.x += this.m_gamma;
	  this.K.col2.y += this.m_gamma;
	  this.K.GetInverse(this.m_mass);
	  this.m_C.x = c.m_sweep.c.x + d - this.m_target.x;
	  this.m_C.y = c.m_sweep.c.y + e - this.m_target.y;
	  c.m_angularVelocity *= 0.98;
	  this.m_impulse.x *= b.dtRatio;
	  this.m_impulse.y *= b.dtRatio;
	  c.m_linearVelocity.x += f * this.m_impulse.x;
	  c.m_linearVelocity.y += f * this.m_impulse.y;
	  c.m_angularVelocity += g * (d * this.m_impulse.y - e * this.m_impulse.x);
	};
	M.prototype.SolveVelocityConstraints = function (b) {
	  var c = this.m_bodyB,
		d,
		e = 0,
		f = 0;
	  d = c.m_xf.R;
	  var g = this.m_localAnchor.x - c.m_sweep.localCenter.x,
		j = this.m_localAnchor.y - c.m_sweep.localCenter.y,
		e = d.col1.x * g + d.col2.x * j,
		j = d.col1.y * g + d.col2.y * j,
		g = e,
		e = c.m_linearVelocity.x + -c.m_angularVelocity * j,
		l = c.m_linearVelocity.y + c.m_angularVelocity * g;
	  d = this.m_mass;
	  e = e + this.m_beta * this.m_C.x + this.m_gamma * this.m_impulse.x;
	  f = l + this.m_beta * this.m_C.y + this.m_gamma * this.m_impulse.y;
	  l = -(d.col1.x * e + d.col2.x * f);
	  f = -(d.col1.y * e + d.col2.y * f);
	  d = this.m_impulse.x;
	  e = this.m_impulse.y;
	  this.m_impulse.x += l;
	  this.m_impulse.y += f;
	  b = b.dt * this.m_maxForce;
	  this.m_impulse.LengthSquared() > b * b && this.m_impulse.Multiply(b / this.m_impulse.Length());
	  l = this.m_impulse.x - d;
	  f = this.m_impulse.y - e;
	  c.m_linearVelocity.x += c.m_invMass * l;
	  c.m_linearVelocity.y += c.m_invMass * f;
	  c.m_angularVelocity += c.m_invI * (g * f - j * l);
	};
	M.prototype.SolvePositionConstraints = function () {
	  return !0;
	};
	Box2D.inherit(N, Box2D.Dynamics.Joints.b2JointDef);
	N.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	N.b2MouseJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.target = new f();
	};
	N.prototype.b2MouseJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_mouseJoint;
	  this.maxForce = 0;
	  this.frequencyHz = 5;
	  this.dampingRatio = 0.7;
	};
	Box2D.inherit(P, Box2D.Dynamics.Joints.b2Joint);
	P.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	P.b2PrismaticJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_localAnchor1 = new f();
	  this.m_localAnchor2 = new f();
	  this.m_localXAxis1 = new f();
	  this.m_localYAxis1 = new f();
	  this.m_axis = new f();
	  this.m_perp = new f();
	  this.m_K = new d();
	  this.m_impulse = new j();
	};
	P.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
	};
	P.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
	};
	P.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x), b * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y));
	};
	P.prototype.GetReactionTorque = function (b) {
	  void 0 === b && (b = 0);
	  return b * this.m_impulse.y;
	};
	P.prototype.GetJointTranslation = function () {
	  var b = this.m_bodyA,
		c = this.m_bodyB,
		d = b.GetWorldPoint(this.m_localAnchor1),
		e = c.GetWorldPoint(this.m_localAnchor2),
		c = e.x - d.x,
		d = e.y - d.y,
		b = b.GetWorldVector(this.m_localXAxis1);
	  return b.x * c + b.y * d;
	};
	P.prototype.GetJointSpeed = function () {
	  var b = this.m_bodyA,
		c = this.m_bodyB,
		d;
	  d = b.m_xf.R;
	  var e = this.m_localAnchor1.x - b.m_sweep.localCenter.x,
		f = this.m_localAnchor1.y - b.m_sweep.localCenter.y,
		g = d.col1.x * e + d.col2.x * f,
		f = d.col1.y * e + d.col2.y * f,
		e = g;
	  d = c.m_xf.R;
	  var j = this.m_localAnchor2.x - c.m_sweep.localCenter.x,
		l = this.m_localAnchor2.y - c.m_sweep.localCenter.y,
		g = d.col1.x * j + d.col2.x * l,
		l = d.col1.y * j + d.col2.y * l,
		j = g;
	  d = c.m_sweep.c.x + j - (b.m_sweep.c.x + e);
	  var g = c.m_sweep.c.y + l - (b.m_sweep.c.y + f),
		m = b.GetWorldVector(this.m_localXAxis1),
		n = b.m_linearVelocity,
		r = c.m_linearVelocity,
		b = b.m_angularVelocity,
		c = c.m_angularVelocity;
	  return d * -b * m.y + g * b * m.x + (m.x * (r.x + -c * l - n.x - -b * f) + m.y * (r.y + c * j - n.y - b * e));
	};
	P.prototype.IsLimitEnabled = function () {
	  return this.m_enableLimit;
	};
	P.prototype.EnableLimit = function (b) {
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_enableLimit = b;
	};
	P.prototype.GetLowerLimit = function () {
	  return this.m_lowerTranslation;
	};
	P.prototype.GetUpperLimit = function () {
	  return this.m_upperTranslation;
	};
	P.prototype.SetLimits = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_lowerTranslation = b;
	  this.m_upperTranslation = c;
	};
	P.prototype.IsMotorEnabled = function () {
	  return this.m_enableMotor;
	};
	P.prototype.EnableMotor = function (b) {
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_enableMotor = b;
	};
	P.prototype.SetMotorSpeed = function (b) {
	  void 0 === b && (b = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_motorSpeed = b;
	};
	P.prototype.GetMotorSpeed = function () {
	  return this.m_motorSpeed;
	};
	P.prototype.SetMaxMotorForce = function (b) {
	  void 0 === b && (b = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_maxMotorForce = b;
	};
	P.prototype.GetMotorForce = function () {
	  return this.m_motorImpulse;
	};
	P.prototype.b2PrismaticJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_localAnchor1.SetV(b.localAnchorA);
	  this.m_localAnchor2.SetV(b.localAnchorB);
	  this.m_localXAxis1.SetV(b.localAxisA);
	  this.m_localYAxis1.x = -this.m_localXAxis1.y;
	  this.m_localYAxis1.y = this.m_localXAxis1.x;
	  this.m_refAngle = b.referenceAngle;
	  this.m_impulse.SetZero();
	  this.m_motorImpulse = this.m_motorMass = 0;
	  this.m_lowerTranslation = b.lowerTranslation;
	  this.m_upperTranslation = b.upperTranslation;
	  this.m_maxMotorForce = b.maxMotorForce;
	  this.m_motorSpeed = b.motorSpeed;
	  this.m_enableLimit = b.enableLimit;
	  this.m_enableMotor = b.enableMotor;
	  this.m_limitState = D.e_inactiveLimit;
	  this.m_axis.SetZero();
	  this.m_perp.SetZero();
	};
	P.prototype.InitVelocityConstraints = function (c) {
	  var d = this.m_bodyA,
		f = this.m_bodyB,
		g,
		j = 0;
	  this.m_localCenterA.SetV(d.GetLocalCenter());
	  this.m_localCenterB.SetV(f.GetLocalCenter());
	  var m = d.GetTransform();
	  f.GetTransform();
	  g = d.m_xf.R;
	  var n = this.m_localAnchor1.x - this.m_localCenterA.x,
		l = this.m_localAnchor1.y - this.m_localCenterA.y,
		j = g.col1.x * n + g.col2.x * l,
		l = g.col1.y * n + g.col2.y * l,
		n = j;
	  g = f.m_xf.R;
	  var p = this.m_localAnchor2.x - this.m_localCenterB.x,
		s = this.m_localAnchor2.y - this.m_localCenterB.y,
		j = g.col1.x * p + g.col2.x * s,
		s = g.col1.y * p + g.col2.y * s,
		p = j;
	  g = f.m_sweep.c.x + p - d.m_sweep.c.x - n;
	  j = f.m_sweep.c.y + s - d.m_sweep.c.y - l;
	  this.m_invMassA = d.m_invMass;
	  this.m_invMassB = f.m_invMass;
	  this.m_invIA = d.m_invI;
	  this.m_invIB = f.m_invI;
	  this.m_axis.SetV(e.MulMV(m.R, this.m_localXAxis1));
	  this.m_a1 = (g + n) * this.m_axis.y - (j + l) * this.m_axis.x;
	  this.m_a2 = p * this.m_axis.y - s * this.m_axis.x;
	  this.m_motorMass = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_a1 * this.m_a1 + this.m_invIB * this.m_a2 * this.m_a2;
	  this.m_motorMass > Number.MIN_VALUE && (this.m_motorMass = 1 / this.m_motorMass);
	  this.m_perp.SetV(e.MulMV(m.R, this.m_localYAxis1));
	  this.m_s1 = (g + n) * this.m_perp.y - (j + l) * this.m_perp.x;
	  this.m_s2 = p * this.m_perp.y - s * this.m_perp.x;
	  m = this.m_invMassA;
	  n = this.m_invMassB;
	  l = this.m_invIA;
	  p = this.m_invIB;
	  this.m_K.col1.x = m + n + l * this.m_s1 * this.m_s1 + p * this.m_s2 * this.m_s2;
	  this.m_K.col1.y = l * this.m_s1 + p * this.m_s2;
	  this.m_K.col1.z = l * this.m_s1 * this.m_a1 + p * this.m_s2 * this.m_a2;
	  this.m_K.col2.x = this.m_K.col1.y;
	  this.m_K.col2.y = l + p;
	  this.m_K.col2.z = l * this.m_a1 + p * this.m_a2;
	  this.m_K.col3.x = this.m_K.col1.z;
	  this.m_K.col3.y = this.m_K.col2.z;
	  this.m_K.col3.z = m + n + l * this.m_a1 * this.m_a1 + p * this.m_a2 * this.m_a2;
	  this.m_enableLimit ? (g = this.m_axis.x * g + this.m_axis.y * j, e.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * b.b2_linearSlop ? this.m_limitState = D.e_equalLimits : g <= this.m_lowerTranslation ? this.m_limitState != D.e_atLowerLimit && (this.m_limitState = D.e_atLowerLimit, this.m_impulse.z = 0) : g >= this.m_upperTranslation ? this.m_limitState != D.e_atUpperLimit && (this.m_limitState = D.e_atUpperLimit, this.m_impulse.z = 0) : (this.m_limitState = D.e_inactiveLimit, this.m_impulse.z = 0)) : this.m_limitState = D.e_inactiveLimit;
	  !1 == this.m_enableMotor && (this.m_motorImpulse = 0);
	  c.warmStarting ? (this.m_impulse.x *= c.dtRatio, this.m_impulse.y *= c.dtRatio, this.m_motorImpulse *= c.dtRatio, c = this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x, g = this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y, j = this.m_impulse.x * this.m_s1 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a1, m = this.m_impulse.x * this.m_s2 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a2, d.m_linearVelocity.x -= this.m_invMassA * c, d.m_linearVelocity.y -= this.m_invMassA * g, d.m_angularVelocity -= this.m_invIA * j, f.m_linearVelocity.x += this.m_invMassB * c, f.m_linearVelocity.y += this.m_invMassB * g, f.m_angularVelocity += this.m_invIB * m) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
	};
	P.prototype.SolveVelocityConstraints = function (b) {
	  var c = this.m_bodyA,
		d = this.m_bodyB,
		g = c.m_linearVelocity,
		m = c.m_angularVelocity,
		n = d.m_linearVelocity,
		s = d.m_angularVelocity,
		l = 0,
		p = 0,
		u = 0,
		r = 0;
	  this.m_enableMotor && this.m_limitState != D.e_equalLimits && (r = this.m_motorMass * (this.m_motorSpeed - (this.m_axis.x * (n.x - g.x) + this.m_axis.y * (n.y - g.y) + this.m_a2 * s - this.m_a1 * m)), l = this.m_motorImpulse, b = b.dt * this.m_maxMotorForce, this.m_motorImpulse = e.Clamp(this.m_motorImpulse + r, -b, b), r = this.m_motorImpulse - l, l = r * this.m_axis.x, p = r * this.m_axis.y, u = r * this.m_a1, r *= this.m_a2, g.x -= this.m_invMassA * l, g.y -= this.m_invMassA * p, m -= this.m_invIA * u, n.x += this.m_invMassB * l, n.y += this.m_invMassB * p, s += this.m_invIB * r);
	  u = this.m_perp.x * (n.x - g.x) + this.m_perp.y * (n.y - g.y) + this.m_s2 * s - this.m_s1 * m;
	  p = s - m;
	  this.m_enableLimit && this.m_limitState != D.e_inactiveLimit ? (b = this.m_axis.x * (n.x - g.x) + this.m_axis.y * (n.y - g.y) + this.m_a2 * s - this.m_a1 * m, l = this.m_impulse.Copy(), b = this.m_K.Solve33(new j(), -u, -p, -b), this.m_impulse.Add(b), this.m_limitState == D.e_atLowerLimit ? this.m_impulse.z = e.Max(this.m_impulse.z, 0) : this.m_limitState == D.e_atUpperLimit && (this.m_impulse.z = e.Min(this.m_impulse.z, 0)), u = -u - (this.m_impulse.z - l.z) * this.m_K.col3.x, p = -p - (this.m_impulse.z - l.z) * this.m_K.col3.y, p = this.m_K.Solve22(new f(), u, p), p.x += l.x, p.y += l.y, this.m_impulse.x = p.x, this.m_impulse.y = p.y, b.x = this.m_impulse.x - l.x, b.y = this.m_impulse.y - l.y, b.z = this.m_impulse.z - l.z, l = b.x * this.m_perp.x + b.z * this.m_axis.x, p = b.x * this.m_perp.y + b.z * this.m_axis.y, u = b.x * this.m_s1 + b.y + b.z * this.m_a1, r = b.x * this.m_s2 + b.y + b.z * this.m_a2) : (b = this.m_K.Solve22(new f(), -u, -p), this.m_impulse.x += b.x, this.m_impulse.y += b.y, l = b.x * this.m_perp.x, p = b.x * this.m_perp.y, u = b.x * this.m_s1 + b.y, r = b.x * this.m_s2 + b.y);
	  g.x -= this.m_invMassA * l;
	  g.y -= this.m_invMassA * p;
	  m -= this.m_invIA * u;
	  n.x += this.m_invMassB * l;
	  n.y += this.m_invMassB * p;
	  s += this.m_invIB * r;
	  c.m_linearVelocity.SetV(g);
	  c.m_angularVelocity = m;
	  d.m_linearVelocity.SetV(n);
	  d.m_angularVelocity = s;
	};
	P.prototype.SolvePositionConstraints = function () {
	  var d = this.m_bodyA,
		g = this.m_bodyB,
		m = d.m_sweep.c,
		n = d.m_sweep.a,
		s = g.m_sweep.c,
		u = g.m_sweep.a,
		B,
		l = 0,
		p = 0,
		A = 0,
		r = 0,
		D = 0,
		p = !1,
		C = 0,
		F = c.FromAngle(n),
		G = c.FromAngle(u);
	  B = F;
	  var D = this.m_localAnchor1.x - this.m_localCenterA.x,
		H = this.m_localAnchor1.y - this.m_localCenterA.y,
		l = B.col1.x * D + B.col2.x * H,
		H = B.col1.y * D + B.col2.y * H,
		D = l;
	  B = G;
	  G = this.m_localAnchor2.x - this.m_localCenterB.x;
	  A = this.m_localAnchor2.y - this.m_localCenterB.y;
	  l = B.col1.x * G + B.col2.x * A;
	  A = B.col1.y * G + B.col2.y * A;
	  G = l;
	  B = s.x + G - m.x - D;
	  l = s.y + A - m.y - H;
	  if (this.m_enableLimit) {
		this.m_axis = e.MulMV(F, this.m_localXAxis1);
		this.m_a1 = (B + D) * this.m_axis.y - (l + H) * this.m_axis.x;
		this.m_a2 = G * this.m_axis.y - A * this.m_axis.x;
		var K = this.m_axis.x * B + this.m_axis.y * l;
		e.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * b.b2_linearSlop ? (C = e.Clamp(K, -b.b2_maxLinearCorrection, b.b2_maxLinearCorrection), r = e.Abs(K), p = !0) : K <= this.m_lowerTranslation ? (C = e.Clamp(K - this.m_lowerTranslation + b.b2_linearSlop, -b.b2_maxLinearCorrection, 0), r = this.m_lowerTranslation - K, p = !0) : K >= this.m_upperTranslation && (C = e.Clamp(K - this.m_upperTranslation + b.b2_linearSlop, 0, b.b2_maxLinearCorrection), r = K - this.m_upperTranslation, p = !0);
	  }
	  this.m_perp = e.MulMV(F, this.m_localYAxis1);
	  this.m_s1 = (B + D) * this.m_perp.y - (l + H) * this.m_perp.x;
	  this.m_s2 = G * this.m_perp.y - A * this.m_perp.x;
	  F = new j();
	  H = this.m_perp.x * B + this.m_perp.y * l;
	  G = u - n - this.m_refAngle;
	  r = e.Max(r, e.Abs(H));
	  D = e.Abs(G);
	  p ? (p = this.m_invMassA, A = this.m_invMassB, B = this.m_invIA, l = this.m_invIB, this.m_K.col1.x = p + A + B * this.m_s1 * this.m_s1 + l * this.m_s2 * this.m_s2, this.m_K.col1.y = B * this.m_s1 + l * this.m_s2, this.m_K.col1.z = B * this.m_s1 * this.m_a1 + l * this.m_s2 * this.m_a2, this.m_K.col2.x = this.m_K.col1.y, this.m_K.col2.y = B + l, this.m_K.col2.z = B * this.m_a1 + l * this.m_a2, this.m_K.col3.x = this.m_K.col1.z, this.m_K.col3.y = this.m_K.col2.z, this.m_K.col3.z = p + A + B * this.m_a1 * this.m_a1 + l * this.m_a2 * this.m_a2, this.m_K.Solve33(F, -H, -G, -C)) : (p = this.m_invMassA, A = this.m_invMassB, B = this.m_invIA, l = this.m_invIB, C = B * this.m_s1 + l * this.m_s2, K = B + l, this.m_K.col1.Set(p + A + B * this.m_s1 * this.m_s1 + l * this.m_s2 * this.m_s2, C, 0), this.m_K.col2.Set(C, K, 0), C = this.m_K.Solve22(new f(), -H, -G), F.x = C.x, F.y = C.y, F.z = 0);
	  C = F.x * this.m_perp.x + F.z * this.m_axis.x;
	  p = F.x * this.m_perp.y + F.z * this.m_axis.y;
	  H = F.x * this.m_s1 + F.y + F.z * this.m_a1;
	  F = F.x * this.m_s2 + F.y + F.z * this.m_a2;
	  m.x -= this.m_invMassA * C;
	  m.y -= this.m_invMassA * p;
	  n -= this.m_invIA * H;
	  s.x += this.m_invMassB * C;
	  s.y += this.m_invMassB * p;
	  u += this.m_invIB * F;
	  d.m_sweep.a = n;
	  g.m_sweep.a = u;
	  d.SynchronizeTransform();
	  g.SynchronizeTransform();
	  return r <= b.b2_linearSlop && D <= b.b2_angularSlop;
	};
	Box2D.inherit(S, Box2D.Dynamics.Joints.b2JointDef);
	S.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	S.b2PrismaticJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	  this.localAxisA = new f();
	};
	S.prototype.b2PrismaticJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_prismaticJoint;
	  this.localAxisA.Set(1, 0);
	  this.referenceAngle = 0;
	  this.enableLimit = !1;
	  this.upperTranslation = this.lowerTranslation = 0;
	  this.enableMotor = !1;
	  this.motorSpeed = this.maxMotorForce = 0;
	};
	S.prototype.Initialize = function (b, c, d, e) {
	  this.bodyA = b;
	  this.bodyB = c;
	  this.localAnchorA = this.bodyA.GetLocalPoint(d);
	  this.localAnchorB = this.bodyB.GetLocalPoint(d);
	  this.localAxisA = this.bodyA.GetLocalVector(e);
	  this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
	};
	Box2D.inherit(K, Box2D.Dynamics.Joints.b2Joint);
	K.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	K.b2PulleyJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_groundAnchor1 = new f();
	  this.m_groundAnchor2 = new f();
	  this.m_localAnchor1 = new f();
	  this.m_localAnchor2 = new f();
	  this.m_u1 = new f();
	  this.m_u2 = new f();
	};
	K.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
	};
	K.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
	};
	K.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_impulse * this.m_u2.x, b * this.m_impulse * this.m_u2.y);
	};
	K.prototype.GetReactionTorque = function () {
	  return 0;
	};
	K.prototype.GetGroundAnchorA = function () {
	  var b = this.m_ground.m_xf.position.Copy();
	  b.Add(this.m_groundAnchor1);
	  return b;
	};
	K.prototype.GetGroundAnchorB = function () {
	  var b = this.m_ground.m_xf.position.Copy();
	  b.Add(this.m_groundAnchor2);
	  return b;
	};
	K.prototype.GetLength1 = function () {
	  var b = this.m_bodyA.GetWorldPoint(this.m_localAnchor1),
		c = b.x - (this.m_ground.m_xf.position.x + this.m_groundAnchor1.x),
		b = b.y - (this.m_ground.m_xf.position.y + this.m_groundAnchor1.y);
	  return Math.sqrt(c * c + b * b);
	};
	K.prototype.GetLength2 = function () {
	  var b = this.m_bodyB.GetWorldPoint(this.m_localAnchor2),
		c = b.x - (this.m_ground.m_xf.position.x + this.m_groundAnchor2.x),
		b = b.y - (this.m_ground.m_xf.position.y + this.m_groundAnchor2.y);
	  return Math.sqrt(c * c + b * b);
	};
	K.prototype.GetRatio = function () {
	  return this.m_ratio;
	};
	K.prototype.b2PulleyJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_ground = this.m_bodyA.m_world.m_groundBody;
	  this.m_groundAnchor1.x = b.groundAnchorA.x - this.m_ground.m_xf.position.x;
	  this.m_groundAnchor1.y = b.groundAnchorA.y - this.m_ground.m_xf.position.y;
	  this.m_groundAnchor2.x = b.groundAnchorB.x - this.m_ground.m_xf.position.x;
	  this.m_groundAnchor2.y = b.groundAnchorB.y - this.m_ground.m_xf.position.y;
	  this.m_localAnchor1.SetV(b.localAnchorA);
	  this.m_localAnchor2.SetV(b.localAnchorB);
	  this.m_ratio = b.ratio;
	  this.m_constant = b.lengthA + this.m_ratio * b.lengthB;
	  this.m_maxLength1 = e.Min(b.maxLengthA, this.m_constant - this.m_ratio * K.b2_minPulleyLength);
	  this.m_maxLength2 = e.Min(b.maxLengthB, (this.m_constant - K.b2_minPulleyLength) / this.m_ratio);
	  this.m_limitImpulse2 = this.m_limitImpulse1 = this.m_impulse = 0;
	};
	K.prototype.InitVelocityConstraints = function (c) {
	  var d = this.m_bodyA,
		e = this.m_bodyB,
		f;
	  f = d.m_xf.R;
	  var g = this.m_localAnchor1.x - d.m_sweep.localCenter.x,
		j = this.m_localAnchor1.y - d.m_sweep.localCenter.y,
		m = f.col1.x * g + f.col2.x * j,
		j = f.col1.y * g + f.col2.y * j,
		g = m;
	  f = e.m_xf.R;
	  var l = this.m_localAnchor2.x - e.m_sweep.localCenter.x,
		n = this.m_localAnchor2.y - e.m_sweep.localCenter.y,
		m = f.col1.x * l + f.col2.x * n,
		n = f.col1.y * l + f.col2.y * n,
		l = m;
	  f = e.m_sweep.c.x + l;
	  var m = e.m_sweep.c.y + n,
		s = this.m_ground.m_xf.position.x + this.m_groundAnchor2.x,
		r = this.m_ground.m_xf.position.y + this.m_groundAnchor2.y;
	  this.m_u1.Set(d.m_sweep.c.x + g - (this.m_ground.m_xf.position.x + this.m_groundAnchor1.x), d.m_sweep.c.y + j - (this.m_ground.m_xf.position.y + this.m_groundAnchor1.y));
	  this.m_u2.Set(f - s, m - r);
	  f = this.m_u1.Length();
	  m = this.m_u2.Length();
	  f > b.b2_linearSlop ? this.m_u1.Multiply(1 / f) : this.m_u1.SetZero();
	  m > b.b2_linearSlop ? this.m_u2.Multiply(1 / m) : this.m_u2.SetZero();
	  0 < this.m_constant - f - this.m_ratio * m ? (this.m_state = D.e_inactiveLimit, this.m_impulse = 0) : this.m_state = D.e_atUpperLimit;
	  f < this.m_maxLength1 ? (this.m_limitState1 = D.e_inactiveLimit, this.m_limitImpulse1 = 0) : this.m_limitState1 = D.e_atUpperLimit;
	  m < this.m_maxLength2 ? (this.m_limitState2 = D.e_inactiveLimit, this.m_limitImpulse2 = 0) : this.m_limitState2 = D.e_atUpperLimit;
	  f = g * this.m_u1.y - j * this.m_u1.x;
	  m = l * this.m_u2.y - n * this.m_u2.x;
	  this.m_limitMass1 = d.m_invMass + d.m_invI * f * f;
	  this.m_limitMass2 = e.m_invMass + e.m_invI * m * m;
	  this.m_pulleyMass = this.m_limitMass1 + this.m_ratio * this.m_ratio * this.m_limitMass2;
	  this.m_limitMass1 = 1 / this.m_limitMass1;
	  this.m_limitMass2 = 1 / this.m_limitMass2;
	  this.m_pulleyMass = 1 / this.m_pulleyMass;
	  c.warmStarting ? (this.m_impulse *= c.dtRatio, this.m_limitImpulse1 *= c.dtRatio, this.m_limitImpulse2 *= c.dtRatio, c = (-this.m_impulse - this.m_limitImpulse1) * this.m_u1.x, f = (-this.m_impulse - this.m_limitImpulse1) * this.m_u1.y, m = (-this.m_ratio * this.m_impulse - this.m_limitImpulse2) * this.m_u2.x, s = (-this.m_ratio * this.m_impulse - this.m_limitImpulse2) * this.m_u2.y, d.m_linearVelocity.x += d.m_invMass * c, d.m_linearVelocity.y += d.m_invMass * f, d.m_angularVelocity += d.m_invI * (g * f - j * c), e.m_linearVelocity.x += e.m_invMass * m, e.m_linearVelocity.y += e.m_invMass * s, e.m_angularVelocity += e.m_invI * (l * s - n * m)) : this.m_limitImpulse2 = this.m_limitImpulse1 = this.m_impulse = 0;
	};
	K.prototype.SolveVelocityConstraints = function () {
	  var b = this.m_bodyA,
		c = this.m_bodyB,
		d;
	  d = b.m_xf.R;
	  var f = this.m_localAnchor1.x - b.m_sweep.localCenter.x,
		g = this.m_localAnchor1.y - b.m_sweep.localCenter.y,
		j = d.col1.x * f + d.col2.x * g,
		g = d.col1.y * f + d.col2.y * g,
		f = j;
	  d = c.m_xf.R;
	  var m = this.m_localAnchor2.x - c.m_sweep.localCenter.x,
		l = this.m_localAnchor2.y - c.m_sweep.localCenter.y,
		j = d.col1.x * m + d.col2.x * l,
		l = d.col1.y * m + d.col2.y * l,
		m = j,
		n = 0,
		s = 0;
	  this.m_state == D.e_atUpperLimit && (d = b.m_linearVelocity.x + -b.m_angularVelocity * g, j = b.m_linearVelocity.y + b.m_angularVelocity * f, n = c.m_linearVelocity.x + -c.m_angularVelocity * l, s = c.m_linearVelocity.y + c.m_angularVelocity * m, d = -(this.m_u1.x * d + this.m_u1.y * j) - this.m_ratio * (this.m_u2.x * n + this.m_u2.y * s), s = this.m_pulleyMass * -d, d = this.m_impulse, this.m_impulse = e.Max(0, this.m_impulse + s), s = this.m_impulse - d, d = -s * this.m_u1.x, j = -s * this.m_u1.y, n = -this.m_ratio * s * this.m_u2.x, s = -this.m_ratio * s * this.m_u2.y, b.m_linearVelocity.x += b.m_invMass * d, b.m_linearVelocity.y += b.m_invMass * j, b.m_angularVelocity += b.m_invI * (f * j - g * d), c.m_linearVelocity.x += c.m_invMass * n, c.m_linearVelocity.y += c.m_invMass * s, c.m_angularVelocity += c.m_invI * (m * s - l * n));
	  this.m_limitState1 == D.e_atUpperLimit && (d = b.m_linearVelocity.x + -b.m_angularVelocity * g, j = b.m_linearVelocity.y + b.m_angularVelocity * f, d = -(this.m_u1.x * d + this.m_u1.y * j), s = -this.m_limitMass1 * d, d = this.m_limitImpulse1, this.m_limitImpulse1 = e.Max(0, this.m_limitImpulse1 + s), s = this.m_limitImpulse1 - d, d = -s * this.m_u1.x, j = -s * this.m_u1.y, b.m_linearVelocity.x += b.m_invMass * d, b.m_linearVelocity.y += b.m_invMass * j, b.m_angularVelocity += b.m_invI * (f * j - g * d));
	  this.m_limitState2 == D.e_atUpperLimit && (n = c.m_linearVelocity.x + -c.m_angularVelocity * l, s = c.m_linearVelocity.y + c.m_angularVelocity * m, d = -(this.m_u2.x * n + this.m_u2.y * s), s = -this.m_limitMass2 * d, d = this.m_limitImpulse2, this.m_limitImpulse2 = e.Max(0, this.m_limitImpulse2 + s), s = this.m_limitImpulse2 - d, n = -s * this.m_u2.x, s = -s * this.m_u2.y, c.m_linearVelocity.x += c.m_invMass * n, c.m_linearVelocity.y += c.m_invMass * s, c.m_angularVelocity += c.m_invI * (m * s - l * n));
	};
	K.prototype.SolvePositionConstraints = function () {
	  var c = this.m_bodyA,
		d = this.m_bodyB,
		f,
		g = this.m_ground.m_xf.position.x + this.m_groundAnchor1.x,
		j = this.m_ground.m_xf.position.y + this.m_groundAnchor1.y,
		m = this.m_ground.m_xf.position.x + this.m_groundAnchor2.x,
		n = this.m_ground.m_xf.position.y + this.m_groundAnchor2.y,
		l = 0,
		p = 0,
		s = 0,
		r = 0,
		u = 0,
		B = 0,
		A = 0,
		C = 0;
	  this.m_state == D.e_atUpperLimit && (f = c.m_xf.R, l = this.m_localAnchor1.x - c.m_sweep.localCenter.x, p = this.m_localAnchor1.y - c.m_sweep.localCenter.y, u = f.col1.x * l + f.col2.x * p, p = f.col1.y * l + f.col2.y * p, l = u, f = d.m_xf.R, s = this.m_localAnchor2.x - d.m_sweep.localCenter.x, r = this.m_localAnchor2.y - d.m_sweep.localCenter.y, u = f.col1.x * s + f.col2.x * r, r = f.col1.y * s + f.col2.y * r, s = u, f = c.m_sweep.c.x + l, u = c.m_sweep.c.y + p, B = d.m_sweep.c.x + s, A = d.m_sweep.c.y + r, this.m_u1.Set(f - g, u - j), this.m_u2.Set(B - m, A - n), f = this.m_u1.Length(), u = this.m_u2.Length(), f > b.b2_linearSlop ? this.m_u1.Multiply(1 / f) : this.m_u1.SetZero(), u > b.b2_linearSlop ? this.m_u2.Multiply(1 / u) : this.m_u2.SetZero(), f = this.m_constant - f - this.m_ratio * u, C = e.Max(C, -f), f = e.Clamp(f + b.b2_linearSlop, -b.b2_maxLinearCorrection, 0), A = -this.m_pulleyMass * f, f = -A * this.m_u1.x, u = -A * this.m_u1.y, B = -this.m_ratio * A * this.m_u2.x, A = -this.m_ratio * A * this.m_u2.y, c.m_sweep.c.x += c.m_invMass * f, c.m_sweep.c.y += c.m_invMass * u, c.m_sweep.a += c.m_invI * (l * u - p * f), d.m_sweep.c.x += d.m_invMass * B, d.m_sweep.c.y += d.m_invMass * A, d.m_sweep.a += d.m_invI * (s * A - r * B), c.SynchronizeTransform(), d.SynchronizeTransform());
	  this.m_limitState1 == D.e_atUpperLimit && (f = c.m_xf.R, l = this.m_localAnchor1.x - c.m_sweep.localCenter.x, p = this.m_localAnchor1.y - c.m_sweep.localCenter.y, u = f.col1.x * l + f.col2.x * p, p = f.col1.y * l + f.col2.y * p, l = u, f = c.m_sweep.c.x + l, u = c.m_sweep.c.y + p, this.m_u1.Set(f - g, u - j), f = this.m_u1.Length(), f > b.b2_linearSlop ? (this.m_u1.x *= 1 / f, this.m_u1.y *= 1 / f) : this.m_u1.SetZero(), f = this.m_maxLength1 - f, C = e.Max(C, -f), f = e.Clamp(f + b.b2_linearSlop, -b.b2_maxLinearCorrection, 0), A = -this.m_limitMass1 * f, f = -A * this.m_u1.x, u = -A * this.m_u1.y, c.m_sweep.c.x += c.m_invMass * f, c.m_sweep.c.y += c.m_invMass * u, c.m_sweep.a += c.m_invI * (l * u - p * f), c.SynchronizeTransform());
	  this.m_limitState2 == D.e_atUpperLimit && (f = d.m_xf.R, s = this.m_localAnchor2.x - d.m_sweep.localCenter.x, r = this.m_localAnchor2.y - d.m_sweep.localCenter.y, u = f.col1.x * s + f.col2.x * r, r = f.col1.y * s + f.col2.y * r, s = u, B = d.m_sweep.c.x + s, A = d.m_sweep.c.y + r, this.m_u2.Set(B - m, A - n), u = this.m_u2.Length(), u > b.b2_linearSlop ? (this.m_u2.x *= 1 / u, this.m_u2.y *= 1 / u) : this.m_u2.SetZero(), f = this.m_maxLength2 - u, C = e.Max(C, -f), f = e.Clamp(f + b.b2_linearSlop, -b.b2_maxLinearCorrection, 0), A = -this.m_limitMass2 * f, B = -A * this.m_u2.x, A = -A * this.m_u2.y, d.m_sweep.c.x += d.m_invMass * B, d.m_sweep.c.y += d.m_invMass * A, d.m_sweep.a += d.m_invI * (s * A - r * B), d.SynchronizeTransform());
	  return C < b.b2_linearSlop;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength = 2;
	});
	Box2D.inherit(ha, Box2D.Dynamics.Joints.b2JointDef);
	ha.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	ha.b2PulleyJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.groundAnchorA = new f();
	  this.groundAnchorB = new f();
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	};
	ha.prototype.b2PulleyJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_pulleyJoint;
	  this.groundAnchorA.Set(-1, 1);
	  this.groundAnchorB.Set(1, 1);
	  this.localAnchorA.Set(-1, 0);
	  this.localAnchorB.Set(1, 0);
	  this.maxLengthB = this.lengthB = this.maxLengthA = this.lengthA = 0;
	  this.ratio = 1;
	  this.collideConnected = !0;
	};
	ha.prototype.Initialize = function (b, c, d, e, f, g, j) {
	  void 0 === j && (j = 0);
	  this.bodyA = b;
	  this.bodyB = c;
	  this.groundAnchorA.SetV(d);
	  this.groundAnchorB.SetV(e);
	  this.localAnchorA = this.bodyA.GetLocalPoint(f);
	  this.localAnchorB = this.bodyB.GetLocalPoint(g);
	  b = f.x - d.x;
	  d = f.y - d.y;
	  this.lengthA = Math.sqrt(b * b + d * d);
	  d = g.x - e.x;
	  e = g.y - e.y;
	  this.lengthB = Math.sqrt(d * d + e * e);
	  this.ratio = j;
	  j = this.lengthA + this.ratio * this.lengthB;
	  this.maxLengthA = j - this.ratio * K.b2_minPulleyLength;
	  this.maxLengthB = (j - K.b2_minPulleyLength) / this.ratio;
	};
	Box2D.inherit(Q, Box2D.Dynamics.Joints.b2Joint);
	Q.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	Q.b2RevoluteJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.K = new c();
	  this.K1 = new c();
	  this.K2 = new c();
	  this.K3 = new c();
	  this.impulse3 = new j();
	  this.impulse2 = new f();
	  this.reduced = new f();
	  this.m_localAnchor1 = new f();
	  this.m_localAnchor2 = new f();
	  this.m_impulse = new j();
	  this.m_mass = new d();
	};
	Q.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
	};
	Q.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
	};
	Q.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_impulse.x, b * this.m_impulse.y);
	};
	Q.prototype.GetReactionTorque = function (b) {
	  void 0 === b && (b = 0);
	  return b * this.m_impulse.z;
	};
	Q.prototype.GetJointAngle = function () {
	  return this.m_bodyB.m_sweep.a - this.m_bodyA.m_sweep.a - this.m_referenceAngle;
	};
	Q.prototype.GetJointSpeed = function () {
	  return this.m_bodyB.m_angularVelocity - this.m_bodyA.m_angularVelocity;
	};
	Q.prototype.IsLimitEnabled = function () {
	  return this.m_enableLimit;
	};
	Q.prototype.EnableLimit = function (b) {
	  this.m_enableLimit = b;
	};
	Q.prototype.GetLowerLimit = function () {
	  return this.m_lowerAngle;
	};
	Q.prototype.GetUpperLimit = function () {
	  return this.m_upperAngle;
	};
	Q.prototype.SetLimits = function (b, c) {
	  void 0 === b && (b = 0);
	  void 0 === c && (c = 0);
	  this.m_lowerAngle = b;
	  this.m_upperAngle = c;
	};
	Q.prototype.IsMotorEnabled = function () {
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  return this.m_enableMotor;
	};
	Q.prototype.EnableMotor = function (b) {
	  this.m_enableMotor = b;
	};
	Q.prototype.SetMotorSpeed = function (b) {
	  void 0 === b && (b = 0);
	  this.m_bodyA.SetAwake(!0);
	  this.m_bodyB.SetAwake(!0);
	  this.m_motorSpeed = b;
	};
	Q.prototype.GetMotorSpeed = function () {
	  return this.m_motorSpeed;
	};
	Q.prototype.SetMaxMotorTorque = function (b) {
	  void 0 === b && (b = 0);
	  this.m_maxMotorTorque = b;
	};
	Q.prototype.GetMotorTorque = function () {
	  return this.m_maxMotorTorque;
	};
	Q.prototype.b2RevoluteJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_localAnchor1.SetV(b.localAnchorA);
	  this.m_localAnchor2.SetV(b.localAnchorB);
	  this.m_referenceAngle = b.referenceAngle;
	  this.m_impulse.SetZero();
	  this.m_motorImpulse = 0;
	  this.m_lowerAngle = b.lowerAngle;
	  this.m_upperAngle = b.upperAngle;
	  this.m_maxMotorTorque = b.maxMotorTorque;
	  this.m_motorSpeed = b.motorSpeed;
	  this.m_enableLimit = b.enableLimit;
	  this.m_enableMotor = b.enableMotor;
	  this.m_limitState = D.e_inactiveLimit;
	};
	Q.prototype.InitVelocityConstraints = function (c) {
	  var d = this.m_bodyA,
		f = this.m_bodyB,
		g,
		j = 0;
	  g = d.m_xf.R;
	  var m = this.m_localAnchor1.x - d.m_sweep.localCenter.x,
		n = this.m_localAnchor1.y - d.m_sweep.localCenter.y,
		j = g.col1.x * m + g.col2.x * n,
		n = g.col1.y * m + g.col2.y * n,
		m = j;
	  g = f.m_xf.R;
	  var l = this.m_localAnchor2.x - f.m_sweep.localCenter.x,
		p = this.m_localAnchor2.y - f.m_sweep.localCenter.y,
		j = g.col1.x * l + g.col2.x * p,
		p = g.col1.y * l + g.col2.y * p,
		l = j;
	  g = d.m_invMass;
	  var j = f.m_invMass,
		s = d.m_invI,
		r = f.m_invI;
	  this.m_mass.col1.x = g + j + n * n * s + p * p * r;
	  this.m_mass.col2.x = -n * m * s - p * l * r;
	  this.m_mass.col3.x = -n * s - p * r;
	  this.m_mass.col1.y = this.m_mass.col2.x;
	  this.m_mass.col2.y = g + j + m * m * s + l * l * r;
	  this.m_mass.col3.y = m * s + l * r;
	  this.m_mass.col1.z = this.m_mass.col3.x;
	  this.m_mass.col2.z = this.m_mass.col3.y;
	  this.m_mass.col3.z = s + r;
	  this.m_motorMass = 1 / (s + r);
	  !1 == this.m_enableMotor && (this.m_motorImpulse = 0);
	  if (this.m_enableLimit) {
		var u = f.m_sweep.a - d.m_sweep.a - this.m_referenceAngle;
		e.Abs(this.m_upperAngle - this.m_lowerAngle) < 2 * b.b2_angularSlop ? this.m_limitState = D.e_equalLimits : u <= this.m_lowerAngle ? (this.m_limitState != D.e_atLowerLimit && (this.m_impulse.z = 0), this.m_limitState = D.e_atLowerLimit) : u >= this.m_upperAngle ? (this.m_limitState != D.e_atUpperLimit && (this.m_impulse.z = 0), this.m_limitState = D.e_atUpperLimit) : (this.m_limitState = D.e_inactiveLimit, this.m_impulse.z = 0);
	  } else this.m_limitState = D.e_inactiveLimit;
	  c.warmStarting ? (this.m_impulse.x *= c.dtRatio, this.m_impulse.y *= c.dtRatio, this.m_motorImpulse *= c.dtRatio, c = this.m_impulse.x, u = this.m_impulse.y, d.m_linearVelocity.x -= g * c, d.m_linearVelocity.y -= g * u, d.m_angularVelocity -= s * (m * u - n * c + this.m_motorImpulse + this.m_impulse.z), f.m_linearVelocity.x += j * c, f.m_linearVelocity.y += j * u, f.m_angularVelocity += r * (l * u - p * c + this.m_motorImpulse + this.m_impulse.z)) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
	};
	Q.prototype.SolveVelocityConstraints = function (b) {
	  var c = this.m_bodyA,
		d = this.m_bodyB,
		f = 0,
		g = 0,
		j = 0,
		m = 0,
		l = 0,
		n = c.m_linearVelocity,
		s = c.m_angularVelocity,
		r = d.m_linearVelocity,
		u = d.m_angularVelocity,
		B = c.m_invMass,
		A = d.m_invMass,
		C = c.m_invI,
		F = d.m_invI;
	  this.m_enableMotor && this.m_limitState != D.e_equalLimits && (g = this.m_motorMass * -(u - s - this.m_motorSpeed), j = this.m_motorImpulse, m = b.dt * this.m_maxMotorTorque, this.m_motorImpulse = e.Clamp(this.m_motorImpulse + g, -m, m), g = this.m_motorImpulse - j, s -= C * g, u += F * g);
	  if (this.m_enableLimit && this.m_limitState != D.e_inactiveLimit) {
		b = c.m_xf.R;
		g = this.m_localAnchor1.x - c.m_sweep.localCenter.x;
		j = this.m_localAnchor1.y - c.m_sweep.localCenter.y;
		f = b.col1.x * g + b.col2.x * j;
		j = b.col1.y * g + b.col2.y * j;
		g = f;
		b = d.m_xf.R;
		m = this.m_localAnchor2.x - d.m_sweep.localCenter.x;
		l = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
		f = b.col1.x * m + b.col2.x * l;
		l = b.col1.y * m + b.col2.y * l;
		m = f;
		b = r.x + -u * l - n.x - -s * j;
		var G = r.y + u * m - n.y - s * g;
		this.m_mass.Solve33(this.impulse3, -b, -G, -(u - s));
		this.m_limitState == D.e_equalLimits ? this.m_impulse.Add(this.impulse3) : this.m_limitState == D.e_atLowerLimit ? (f = this.m_impulse.z + this.impulse3.z, 0 > f && (this.m_mass.Solve22(this.reduced, -b, -G), this.impulse3.x = this.reduced.x, this.impulse3.y = this.reduced.y, this.impulse3.z = -this.m_impulse.z, this.m_impulse.x += this.reduced.x, this.m_impulse.y += this.reduced.y, this.m_impulse.z = 0)) : this.m_limitState == D.e_atUpperLimit && (f = this.m_impulse.z + this.impulse3.z, 0 < f && (this.m_mass.Solve22(this.reduced, -b, -G), this.impulse3.x = this.reduced.x, this.impulse3.y = this.reduced.y, this.impulse3.z = -this.m_impulse.z, this.m_impulse.x += this.reduced.x, this.m_impulse.y += this.reduced.y, this.m_impulse.z = 0));
		n.x -= B * this.impulse3.x;
		n.y -= B * this.impulse3.y;
		s -= C * (g * this.impulse3.y - j * this.impulse3.x + this.impulse3.z);
		r.x += A * this.impulse3.x;
		r.y += A * this.impulse3.y;
		u += F * (m * this.impulse3.y - l * this.impulse3.x + this.impulse3.z);
	  } else b = c.m_xf.R, g = this.m_localAnchor1.x - c.m_sweep.localCenter.x, j = this.m_localAnchor1.y - c.m_sweep.localCenter.y, f = b.col1.x * g + b.col2.x * j, j = b.col1.y * g + b.col2.y * j, g = f, b = d.m_xf.R, m = this.m_localAnchor2.x - d.m_sweep.localCenter.x, l = this.m_localAnchor2.y - d.m_sweep.localCenter.y, f = b.col1.x * m + b.col2.x * l, l = b.col1.y * m + b.col2.y * l, m = f, this.m_mass.Solve22(this.impulse2, -(r.x + -u * l - n.x - -s * j), -(r.y + u * m - n.y - s * g)), this.m_impulse.x += this.impulse2.x, this.m_impulse.y += this.impulse2.y, n.x -= B * this.impulse2.x, n.y -= B * this.impulse2.y, s -= C * (g * this.impulse2.y - j * this.impulse2.x), r.x += A * this.impulse2.x, r.y += A * this.impulse2.y, u += F * (m * this.impulse2.y - l * this.impulse2.x);
	  c.m_linearVelocity.SetV(n);
	  c.m_angularVelocity = s;
	  d.m_linearVelocity.SetV(r);
	  d.m_angularVelocity = u;
	};
	Q.prototype.SolvePositionConstraints = function () {
	  var c = 0,
		d,
		f = this.m_bodyA,
		g = this.m_bodyB,
		j = 0,
		m = 0,
		n = 0,
		l = 0;
	  if (this.m_enableLimit && this.m_limitState != D.e_inactiveLimit) {
		var c = g.m_sweep.a - f.m_sweep.a - this.m_referenceAngle,
		  p = 0;
		this.m_limitState == D.e_equalLimits ? (c = e.Clamp(c - this.m_lowerAngle, -b.b2_maxAngularCorrection, b.b2_maxAngularCorrection), p = -this.m_motorMass * c, j = e.Abs(c)) : this.m_limitState == D.e_atLowerLimit ? (c -= this.m_lowerAngle, j = -c, c = e.Clamp(c + b.b2_angularSlop, -b.b2_maxAngularCorrection, 0), p = -this.m_motorMass * c) : this.m_limitState == D.e_atUpperLimit && (j = c -= this.m_upperAngle, c = e.Clamp(c - b.b2_angularSlop, 0, b.b2_maxAngularCorrection), p = -this.m_motorMass * c);
		f.m_sweep.a -= f.m_invI * p;
		g.m_sweep.a += g.m_invI * p;
		f.SynchronizeTransform();
		g.SynchronizeTransform();
	  }
	  d = f.m_xf.R;
	  p = this.m_localAnchor1.x - f.m_sweep.localCenter.x;
	  c = this.m_localAnchor1.y - f.m_sweep.localCenter.y;
	  m = d.col1.x * p + d.col2.x * c;
	  c = d.col1.y * p + d.col2.y * c;
	  p = m;
	  d = g.m_xf.R;
	  var s = this.m_localAnchor2.x - g.m_sweep.localCenter.x,
		r = this.m_localAnchor2.y - g.m_sweep.localCenter.y,
		m = d.col1.x * s + d.col2.x * r,
		r = d.col1.y * s + d.col2.y * r,
		s = m,
		n = g.m_sweep.c.x + s - f.m_sweep.c.x - p,
		l = g.m_sweep.c.y + r - f.m_sweep.c.y - c,
		u = n * n + l * l;
	  d = Math.sqrt(u);
	  var m = f.m_invMass,
		B = g.m_invMass,
		A = f.m_invI,
		C = g.m_invI,
		F = 10 * b.b2_linearSlop;
	  u > F * F && (u = 1 / (m + B), n = u * -n, l = u * -l, f.m_sweep.c.x -= 0.5 * m * n, f.m_sweep.c.y -= 0.5 * m * l, g.m_sweep.c.x += 0.5 * B * n, g.m_sweep.c.y += 0.5 * B * l, n = g.m_sweep.c.x + s - f.m_sweep.c.x - p, l = g.m_sweep.c.y + r - f.m_sweep.c.y - c);
	  this.K1.col1.x = m + B;
	  this.K1.col2.x = 0;
	  this.K1.col1.y = 0;
	  this.K1.col2.y = m + B;
	  this.K2.col1.x = A * c * c;
	  this.K2.col2.x = -A * p * c;
	  this.K2.col1.y = -A * p * c;
	  this.K2.col2.y = A * p * p;
	  this.K3.col1.x = C * r * r;
	  this.K3.col2.x = -C * s * r;
	  this.K3.col1.y = -C * s * r;
	  this.K3.col2.y = C * s * s;
	  this.K.SetM(this.K1);
	  this.K.AddM(this.K2);
	  this.K.AddM(this.K3);
	  this.K.Solve(Q.tImpulse, -n, -l);
	  n = Q.tImpulse.x;
	  l = Q.tImpulse.y;
	  f.m_sweep.c.x -= f.m_invMass * n;
	  f.m_sweep.c.y -= f.m_invMass * l;
	  f.m_sweep.a -= f.m_invI * (p * l - c * n);
	  g.m_sweep.c.x += g.m_invMass * n;
	  g.m_sweep.c.y += g.m_invMass * l;
	  g.m_sweep.a += g.m_invI * (s * l - r * n);
	  f.SynchronizeTransform();
	  g.SynchronizeTransform();
	  return d <= b.b2_linearSlop && j <= b.b2_angularSlop;
	};
	Box2D.postDefs.push(function () {
	  Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse = new f();
	});
	Box2D.inherit(R, Box2D.Dynamics.Joints.b2JointDef);
	R.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	R.b2RevoluteJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	};
	R.prototype.b2RevoluteJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_revoluteJoint;
	  this.localAnchorA.Set(0, 0);
	  this.localAnchorB.Set(0, 0);
	  this.motorSpeed = this.maxMotorTorque = this.upperAngle = this.lowerAngle = this.referenceAngle = 0;
	  this.enableMotor = this.enableLimit = !1;
	};
	R.prototype.Initialize = function (b, c, d) {
	  this.bodyA = b;
	  this.bodyB = c;
	  this.localAnchorA = this.bodyA.GetLocalPoint(d);
	  this.localAnchorB = this.bodyB.GetLocalPoint(d);
	  this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
	};
	Box2D.inherit(ca, Box2D.Dynamics.Joints.b2Joint);
	ca.prototype.__super = Box2D.Dynamics.Joints.b2Joint.prototype;
	ca.b2WeldJoint = function () {
	  Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
	  this.m_localAnchorA = new f();
	  this.m_localAnchorB = new f();
	  this.m_impulse = new j();
	  this.m_mass = new d();
	};
	ca.prototype.GetAnchorA = function () {
	  return this.m_bodyA.GetWorldPoint(this.m_localAnchorA);
	};
	ca.prototype.GetAnchorB = function () {
	  return this.m_bodyB.GetWorldPoint(this.m_localAnchorB);
	};
	ca.prototype.GetReactionForce = function (b) {
	  void 0 === b && (b = 0);
	  return new f(b * this.m_impulse.x, b * this.m_impulse.y);
	};
	ca.prototype.GetReactionTorque = function (b) {
	  void 0 === b && (b = 0);
	  return b * this.m_impulse.z;
	};
	ca.prototype.b2WeldJoint = function (b) {
	  this.__super.b2Joint.call(this, b);
	  this.m_localAnchorA.SetV(b.localAnchorA);
	  this.m_localAnchorB.SetV(b.localAnchorB);
	  this.m_referenceAngle = b.referenceAngle;
	  this.m_impulse.SetZero();
	  this.m_mass = new d();
	};
	ca.prototype.InitVelocityConstraints = function (b) {
	  var c,
		d = 0,
		e = this.m_bodyA,
		f = this.m_bodyB;
	  c = e.m_xf.R;
	  var g = this.m_localAnchorA.x - e.m_sweep.localCenter.x,
		j = this.m_localAnchorA.y - e.m_sweep.localCenter.y,
		d = c.col1.x * g + c.col2.x * j,
		j = c.col1.y * g + c.col2.y * j,
		g = d;
	  c = f.m_xf.R;
	  var l = this.m_localAnchorB.x - f.m_sweep.localCenter.x,
		m = this.m_localAnchorB.y - f.m_sweep.localCenter.y,
		d = c.col1.x * l + c.col2.x * m,
		m = c.col1.y * l + c.col2.y * m,
		l = d;
	  c = e.m_invMass;
	  var d = f.m_invMass,
		n = e.m_invI,
		r = f.m_invI;
	  this.m_mass.col1.x = c + d + j * j * n + m * m * r;
	  this.m_mass.col2.x = -j * g * n - m * l * r;
	  this.m_mass.col3.x = -j * n - m * r;
	  this.m_mass.col1.y = this.m_mass.col2.x;
	  this.m_mass.col2.y = c + d + g * g * n + l * l * r;
	  this.m_mass.col3.y = g * n + l * r;
	  this.m_mass.col1.z = this.m_mass.col3.x;
	  this.m_mass.col2.z = this.m_mass.col3.y;
	  this.m_mass.col3.z = n + r;
	  b.warmStarting ? (this.m_impulse.x *= b.dtRatio, this.m_impulse.y *= b.dtRatio, this.m_impulse.z *= b.dtRatio, e.m_linearVelocity.x -= c * this.m_impulse.x, e.m_linearVelocity.y -= c * this.m_impulse.y, e.m_angularVelocity -= n * (g * this.m_impulse.y - j * this.m_impulse.x + this.m_impulse.z), f.m_linearVelocity.x += d * this.m_impulse.x, f.m_linearVelocity.y += d * this.m_impulse.y, f.m_angularVelocity += r * (l * this.m_impulse.y - m * this.m_impulse.x + this.m_impulse.z)) : this.m_impulse.SetZero();
	};
	ca.prototype.SolveVelocityConstraints = function () {
	  var b,
		c = 0,
		d = this.m_bodyA,
		e = this.m_bodyB,
		f = d.m_linearVelocity,
		g = d.m_angularVelocity,
		m = e.m_linearVelocity,
		l = e.m_angularVelocity,
		n = d.m_invMass,
		s = e.m_invMass,
		r = d.m_invI,
		u = e.m_invI;
	  b = d.m_xf.R;
	  var B = this.m_localAnchorA.x - d.m_sweep.localCenter.x,
		A = this.m_localAnchorA.y - d.m_sweep.localCenter.y,
		c = b.col1.x * B + b.col2.x * A,
		A = b.col1.y * B + b.col2.y * A,
		B = c;
	  b = e.m_xf.R;
	  var C = this.m_localAnchorB.x - e.m_sweep.localCenter.x,
		D = this.m_localAnchorB.y - e.m_sweep.localCenter.y,
		c = b.col1.x * C + b.col2.x * D,
		D = b.col1.y * C + b.col2.y * D,
		C = c;
	  b = m.x - l * D - f.x + g * A;
	  var c = m.y + l * C - f.y - g * B,
		F = l - g,
		G = new j();
	  this.m_mass.Solve33(G, -b, -c, -F);
	  this.m_impulse.Add(G);
	  f.x -= n * G.x;
	  f.y -= n * G.y;
	  g -= r * (B * G.y - A * G.x + G.z);
	  m.x += s * G.x;
	  m.y += s * G.y;
	  l += u * (C * G.y - D * G.x + G.z);
	  d.m_angularVelocity = g;
	  e.m_angularVelocity = l;
	};
	ca.prototype.SolvePositionConstraints = function () {
	  var c,
		d = 0,
		f = this.m_bodyA,
		g = this.m_bodyB;
	  c = f.m_xf.R;
	  var m = this.m_localAnchorA.x - f.m_sweep.localCenter.x,
		n = this.m_localAnchorA.y - f.m_sweep.localCenter.y,
		d = c.col1.x * m + c.col2.x * n,
		n = c.col1.y * m + c.col2.y * n,
		m = d;
	  c = g.m_xf.R;
	  var s = this.m_localAnchorB.x - g.m_sweep.localCenter.x,
		l = this.m_localAnchorB.y - g.m_sweep.localCenter.y,
		d = c.col1.x * s + c.col2.x * l,
		l = c.col1.y * s + c.col2.y * l,
		s = d;
	  c = f.m_invMass;
	  var d = g.m_invMass,
		p = f.m_invI,
		u = g.m_invI,
		r = g.m_sweep.c.x + s - f.m_sweep.c.x - m,
		B = g.m_sweep.c.y + l - f.m_sweep.c.y - n,
		A = g.m_sweep.a - f.m_sweep.a - this.m_referenceAngle,
		C = 10 * b.b2_linearSlop,
		D = Math.sqrt(r * r + B * B),
		F = e.Abs(A);
	  D > C && (p *= 1, u *= 1);
	  this.m_mass.col1.x = c + d + n * n * p + l * l * u;
	  this.m_mass.col2.x = -n * m * p - l * s * u;
	  this.m_mass.col3.x = -n * p - l * u;
	  this.m_mass.col1.y = this.m_mass.col2.x;
	  this.m_mass.col2.y = c + d + m * m * p + s * s * u;
	  this.m_mass.col3.y = m * p + s * u;
	  this.m_mass.col1.z = this.m_mass.col3.x;
	  this.m_mass.col2.z = this.m_mass.col3.y;
	  this.m_mass.col3.z = p + u;
	  C = new j();
	  this.m_mass.Solve33(C, -r, -B, -A);
	  f.m_sweep.c.x -= c * C.x;
	  f.m_sweep.c.y -= c * C.y;
	  f.m_sweep.a -= p * (m * C.y - n * C.x + C.z);
	  g.m_sweep.c.x += d * C.x;
	  g.m_sweep.c.y += d * C.y;
	  g.m_sweep.a += u * (s * C.y - l * C.x + C.z);
	  f.SynchronizeTransform();
	  g.SynchronizeTransform();
	  return D <= b.b2_linearSlop && F <= b.b2_angularSlop;
	};
	Box2D.inherit(W, Box2D.Dynamics.Joints.b2JointDef);
	W.prototype.__super = Box2D.Dynamics.Joints.b2JointDef.prototype;
	W.b2WeldJointDef = function () {
	  Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
	  this.localAnchorA = new f();
	  this.localAnchorB = new f();
	};
	W.prototype.b2WeldJointDef = function () {
	  this.__super.b2JointDef.call(this);
	  this.type = D.e_weldJoint;
	  this.referenceAngle = 0;
	};
	W.prototype.Initialize = function (b, c, d) {
	  this.bodyA = b;
	  this.bodyB = c;
	  this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
	  this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
	  this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
	};
  })();
  (function () {
	var b = Box2D.Dynamics.b2DebugDraw;
	b.b2DebugDraw = function () {
	  this.m_xformScale = this.m_fillAlpha = this.m_alpha = this.m_lineThickness = this.m_drawScale = 1;
	  var b = this;
	  this.m_sprite = {
		graphics: {
		  clear: function () {
			b.m_ctx.clearRect(0, 0, b.m_ctx.canvas.width, b.m_ctx.canvas.height);
		  }
		}
	  };
	};
	b.prototype._color = function (b, d) {
	  return "rgba(" + ((b & 16711680) >> 16) + "," + ((b & 65280) >> 8) + "," + (b & 255) + "," + d + ")";
	};
	b.prototype.b2DebugDraw = function () {
	  this.m_drawFlags = 0;
	};
	b.prototype.SetFlags = function (b) {
	  void 0 === b && (b = 0);
	  this.m_drawFlags = b;
	};
	b.prototype.GetFlags = function () {
	  return this.m_drawFlags;
	};
	b.prototype.AppendFlags = function (b) {
	  void 0 === b && (b = 0);
	  this.m_drawFlags |= b;
	};
	b.prototype.ClearFlags = function (b) {
	  void 0 === b && (b = 0);
	  this.m_drawFlags &= ~b;
	};
	b.prototype.SetSprite = function (b) {
	  this.m_ctx = b;
	};
	b.prototype.GetSprite = function () {
	  return this.m_ctx;
	};
	b.prototype.SetDrawScale = function (b) {
	  void 0 === b && (b = 0);
	  this.m_drawScale = b;
	};
	b.prototype.GetDrawScale = function () {
	  return this.m_drawScale;
	};
	b.prototype.SetLineThickness = function (b) {
	  void 0 === b && (b = 0);
	  this.m_lineThickness = b;
	  this.m_ctx.strokeWidth = b;
	};
	b.prototype.GetLineThickness = function () {
	  return this.m_lineThickness;
	};
	b.prototype.SetAlpha = function (b) {
	  void 0 === b && (b = 0);
	  this.m_alpha = b;
	};
	b.prototype.GetAlpha = function () {
	  return this.m_alpha;
	};
	b.prototype.SetFillAlpha = function (b) {
	  void 0 === b && (b = 0);
	  this.m_fillAlpha = b;
	};
	b.prototype.GetFillAlpha = function () {
	  return this.m_fillAlpha;
	};
	b.prototype.SetXFormScale = function (b) {
	  void 0 === b && (b = 0);
	  this.m_xformScale = b;
	};
	b.prototype.GetXFormScale = function () {
	  return this.m_xformScale;
	};
	b.prototype.DrawPolygon = function (b, d, e) {
	  if (d) {
		var f = this.m_ctx,
		  j = this.m_drawScale;
		f.beginPath();
		f.strokeStyle = this._color(e.color, this.m_alpha);
		f.moveTo(b[0].x * j, b[0].y * j);
		for (e = 1; e < d; e++) f.lineTo(b[e].x * j, b[e].y * j);
		f.lineTo(b[0].x * j, b[0].y * j);
		f.closePath();
		f.stroke();
	  }
	};
	b.prototype.DrawSolidPolygon = function (b, d, e) {
	  if (d) {
		var f = this.m_ctx,
		  j = this.m_drawScale;
		f.beginPath();
		f.strokeStyle = this._color(e.color, this.m_alpha);
		f.fillStyle = this._color(e.color, this.m_fillAlpha);
		f.moveTo(b[0].x * j, b[0].y * j);
		for (e = 1; e < d; e++) f.lineTo(b[e].x * j, b[e].y * j);
		f.lineTo(b[0].x * j, b[0].y * j);
		f.closePath();
		f.fill();
		f.stroke();
	  }
	};
	b.prototype.DrawCircle = function (b, d, e) {
	  if (d) {
		var f = this.m_ctx,
		  j = this.m_drawScale;
		f.beginPath();
		f.strokeStyle = this._color(e.color, this.m_alpha);
		f.arc(b.x * j, b.y * j, d * j, 0, 2 * Math.PI, !0);
		f.closePath();
		f.stroke();
	  }
	};
	b.prototype.DrawSolidCircle = function (b, d, e, f) {
	  if (d) {
		var j = this.m_ctx,
		  n = this.m_drawScale,
		  m = b.x * n,
		  g = b.y * n;
		j.moveTo(0, 0);
		j.beginPath();
		j.strokeStyle = this._color(f.color, this.m_alpha);
		j.fillStyle = this._color(f.color, this.m_fillAlpha);
		j.arc(m, g, d * n, 0, 2 * Math.PI, !0);
		j.moveTo(m, g);
		j.lineTo((b.x + e.x * d) * n, (b.y + e.y * d) * n);
		j.closePath();
		j.fill();
		j.stroke();
	  }
	};
	b.prototype.DrawSegment = function (b, d, e) {
	  var f = this.m_ctx,
		j = this.m_drawScale;
	  f.strokeStyle = this._color(e.color, this.m_alpha);
	  f.beginPath();
	  f.moveTo(b.x * j, b.y * j);
	  f.lineTo(d.x * j, d.y * j);
	  f.closePath();
	  f.stroke();
	};
	b.prototype.DrawTransform = function (b) {
	  var d = this.m_ctx,
		e = this.m_drawScale;
	  d.beginPath();
	  d.strokeStyle = this._color(16711680, this.m_alpha);
	  d.moveTo(b.position.x * e, b.position.y * e);
	  d.lineTo((b.position.x + this.m_xformScale * b.R.col1.x) * e, (b.position.y + this.m_xformScale * b.R.col1.y) * e);
	  d.strokeStyle = this._color(65280, this.m_alpha);
	  d.moveTo(b.position.x * e, b.position.y * e);
	  d.lineTo((b.position.x + this.m_xformScale * b.R.col2.x) * e, (b.position.y + this.m_xformScale * b.R.col2.y) * e);
	  d.closePath();
	  d.stroke();
	};
  })();
  var i;
  for (i = 0; i < Box2D.postDefs.length; ++i) Box2D.postDefs[i]();
  delete Box2D.postDefs;
  "undefined" != typeof global && (global.Box2D = Box2D);
  ig.baked = !0;
  ig.module("plugins.box2d.lib").defines(function () {});
  ig.baked = !0;
  ig.module("plugins.box2d.game").requires("plugins.box2d.lib", "impact.game").defines(function () {
	ig.Box2DGame = ig.Game.extend({
	  speed: 1,
	  collisionRects: [],
	  debugCollisionRects: !1,
	  worldVelocityIterations: 6,
	  worldPositionIterations: 6,
	  updateTimestep: 1 / 60,
	  updateTimestepAccumulator: 0,
	  updateTimestepAccumulatorRatio: 0,
	  lastUpdateTime: -1,
	  nWorldSteps: 0,
	  bodyDestroyQueue: [],
	  defaultTileSegmentsDef: {},
	  defaultTileVerticesDef: {},
	  loadLevel: function (b) {
		this.collisionMap = ig.CollisionMap.staticNoCollision;
		for (var c = 0; c < b.layer.length; c++) {
		  var d = b.layer[c];
		  "collision" == d.name && (this.collisionMap = new ig.CollisionMap(d.tilesize, d.data));
		}
		this.mergedShape = this.mergeRectangles(this.collisionMap);
		ig.world = this.createWorldFromCollisionMap(this.collisionMap, this.mergedShape);
		this.setupContactListener();
		this.parent(b);
	  },
	  createWorldFromMap: function (b, c, d, e) {
		var f = new Box2D.Collision.b2AABB();
		f.lowerBound.Set(0, 0);
		f.upperBound.Set((c + 1) * e * Box2D.SCALE, (d + 1) * e * Box2D.SCALE);
		f = new Box2D.Common.Math.b2Vec2(0, ig.game.gravity * Box2D.SCALE);
		world = new Box2D.Dynamics.b2World(f, !0);
		b = ig.copy(b);
		this.collisionRects = [];
		for (f = 0; f < d; f++) for (var j = 0; j < c; j++) if (b[f][j]) {
		  var n = this._extractRectFromMap(b, c, d, j, f);
		  this.collisionRects.push(n);
		}
		for (c = 0; c < this.collisionRects.length; c++) d = this.collisionRects[c], b = new Box2D.Dynamics.b2BodyDef(), b.position.Set(d.x * e * Box2D.SCALE + d.width * e / 2 * Box2D.SCALE, d.y * e * Box2D.SCALE + d.height * e / 2 * Box2D.SCALE), b = world.CreateBody(b), f = new Box2D.Collision.Shapes.b2PolygonShape(), f.SetAsBox(d.width * e / 2 * Box2D.SCALE, d.height * e / 2 * Box2D.SCALE), b.CreateFixture2(f);
		return world;
	  },
	  _extractRectFromMap: function (b, c, d, e, f) {
		for (var j = {
			x: e,
			y: f,
			width: 1,
			height: 1
		  }, n = e + 1; n < c && b[f][n]; n++) j.width++, b[f][n] = 0;
		for (c = f + 1; c < d; c++) {
		  f = 0;
		  for (n = e; n < e + j.width && b[c][n]; n++) f++;
		  if (f == j.width) {
			j.height++;
			for (n = e; n < e + j.width; n++) b[c][n] = 0;
		  } else break;
		}
		return j;
	  },
	  update: function () {
		if (!ig.game.box2dPaused && ig.world) {
		  var b = ig.system.clock.delta() - this.lastUpdateTime;
		  this.lastUpdateTime = ig.system.clock.delta();
		  this.updateTimestepAccumulator += b;
		  this.nWorldSteps = Math.floor(this.updateTimestepAccumulator / this.updateTimestep);
		  0 < this.nWorldSteps && (this.updateTimestepAccumulator -= this.nWorldSteps * this.updateTimestep);
		  this.updateTimestepAccumulatorRatio = this.updateTimestepAccumulator / this.updateTimestep;
		  for (var b = Math.min(this.nWorldSteps, 5), c = 0; c < b; c++) {
			this.resetSmoothStates();
			for (var d = 0; d < this.speed; d++) ig.world.Step(this.updateTimestep, this.worldVelocityIterations, this.worldPositionIterations);
			for (d = ig.world.GetBodyList(); d; d = d.m_next) if (d.IsAwake()) {
			  var e = d.GetFixtureList();
			  if (!e || !e.IsSensor()) {
				var e = 0.6 > Math.abs(d.GetAngularVelocity()),
				  f = 0.6 > Math.abs(d.GetLinearVelocity().Length());
				e && f ? 30 < d.slowTime ? (d.slowTime = 0, d.SetAwake(!1)) : d.slowTime += 1 : d.slowTime = 0;
			  }
			}
		  }
		  ig.world.ClearForces();
		  this.smoothStates();
		}
		this.parent();
		if (0 < this.bodyDestroyQueue.length) {
		  for (c = 0; c < this.bodyDestroyQueue.length; c++) ig.world.DestroyBody(this.bodyDestroyQueue[c]);
		  this.bodyDestroyQueue = [];
		}
	  },
	  smoothStates: function () {
		for (var b = 1 - this.updateTimestepAccumulatorRatio, c = 0; c < this.entities.length; c++) {
		  var d = this.entities[c];
		  null != d.body && d.dynamicType != Box2D.Dynamics.b2Body.b2_staticBody && (d.pos.x = this.updateTimestepAccumulatorRatio * d.body.GetPosition().x + b * d.previousBodyPosition.x, d.pos.y = this.updateTimestepAccumulatorRatio * d.body.GetPosition().y + b * d.previousBodyPosition.y, d.angle = this.updateTimestepAccumulatorRatio * d.body.GetAngle() + b * d.previousBodyAngle, d.currentAnim && (d.currentAnim.update(), d.currentAnim.angle = d.angle));
		}
	  },
	  resetSmoothStates: function () {
		for (var b = 0; b < this.entities.length; b++) {
		  var c = this.entities[b];
		  null != c.body && c.dynamicType != Box2D.Dynamics.b2Body.b2_staticBody && (c.pos.x = c.body.GetPosition().x, c.previousBodyPosition.x = c.pos.x, c.pos.y = c.body.GetPosition().y, c.previousBodyPosition.y = c.pos.y, c.angle = c.body.GetAngle(), c.previousBodyAngle = c.body.GetAngle(), c.currentAnim && (c.currentAnim.update(), c.currentAnim.angle = c.angle));
		}
	  },
	  draw: function () {
		this.parent();
		if (this.debugCollisionRects) for (var b = this.collisionMap.tilesize, c = 0; c < this.collisionRects.length; c++) {
		  var d = this.collisionRects[c];
		  ig.system.context.strokeStyle = "#00ff00";
		  ig.system.context.strokeRect(ig.system.getDrawPos(d.x * b - this.screen.x), ig.system.getDrawPos(d.y * b - this.screen.y), ig.system.getDrawPos(d.width * b), ig.system.getDrawPos(d.height * b));
		}
	  },
	  queueDestroyBody: function (b) {
		this.bodyDestroyQueue.push(b);
	  },
	  mergeRectangles: function (b) {
		if (void 0 != b.data) {
		  for (var c = ig.copy(b.data), d = [], e = 0; e < c.length; e++) {
			void 0 == d[e] && (d[e] = []);
			for (var f = 0; f < c[0].length; f++) d[e].push(0);
		  }
		  c = this._shapesFromCollisionMap(b);
		  b = [];
		  f = [];
		  for (e = 0; e < c.length; e++) 1 == c[e].id ? (f.push(c[e]), d[c[e].tile.y][c[e].tile.x] = f[f.length - 1]) : b.push(c[e]);
		  for (e = f.length - 1; 0 <= e; e--) 1 == f[e].id && (f[e].neighbours = this.checkNeighbour(d, f[e].tile.x, f[e].tile.y));
		  d = this.linkSquares(f, d);
		  return b.concat(d);
		}
	  },
	  sideAbleCheck: function (b, c, d, e) {
		return b ? b[d] ? b[d][c] ? b[d][c].neighbours ? -1 < b[d][c].neighbours.indexOf(e) ? !0 : !1 : !1 : !1 : !1 : !1;
	  },
	  linkSquares: function (b, c) {
		for (var d = [], e = [], f = 0; f < b.length; f++) {
		  var j = b[f],
			n = j.tile.x,
			m = j.tile.y;
		  if (!(-1 < d.indexOf(j))) if (d.push(j), -1 < j.neighbours.indexOf("right")) {
			for (var g = 1; !0 == this.sideAbleCheck(c, j.tile.x + g, j.tile.y, "right");) j.tile.x + g < n && (n = j.tile.x + g), d.push(c[j.tile.y][j.tile.x + g]), g++;
			c[j.tile.y][n].settings.size.x *= g + 1;
			for (var s = c[j.tile.y][n].settings.vertices, A = 0; A < s.length; A++) s[A].x *= g + 1;
			d.push(c[j.tile.y][j.tile.x + g + 1]);
			e.push(c[j.tile.y][n]);
		  } else if (-1 < j.neighbours.indexOf("down") && -1 == j.neighbours.indexOf("right") && -1 == j.neighbours.indexOf("left")) {
			j.tile.y + g < m && (m = j.tile.y + g);
			s = 0;
			for (n = 1; !0 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "down") && !1 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "right") && !1 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "left");) s = 1, d.push(c[j.tile.y + n][j.tile.x]), n++;
			!0 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "up") && !1 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "right") && !1 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "left") ? s = 1 : !0 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "up") && !0 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "right") ? (d.splice(d.indexOf(c[j.tile.y + n][j.tile.x]), 1), n--) : !0 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "up") && !0 == this.sideAbleCheck(c, j.tile.x, j.tile.y + n, "left") && (d.splice(d.indexOf(c[j.tile.y + n][j.tile.x]), 1), n--);
			if (1 == s) {
			  c[m][j.tile.x].settings.size.y *= n + 1;
			  s = c[m][j.tile.x].settings.vertices;
			  for (A = 0; A < s.length; A++) s[A].y *= n + 1;
			  c[j.tile.y + n] && d.push(c[j.tile.y + n][j.tile.x]);
			}
			e.push(c[m][j.tile.x]);
		  } else if (!(-1 < j.neighbours.indexOf("left"))) if (-1 < j.neighbours.indexOf("up")) {
			if (!0 == this.sideAbleCheck(c, j.tile.x, j.tile.y - 1, "down") && (!0 == this.sideAbleCheck(c, j.tile.x, j.tile.y - 1, "right") || !0 == this.sideAbleCheck(c, j.tile.x, j.tile.y - 1, "left"))) d.push(c[j.tile.y][j.tile.x]), e.push(c[j.tile.y][j.tile.x]);
		  } else d.push(c[j.tile.y][j.tile.x]), e.push(c[j.tile.y][j.tile.x]);
		}
		return e;
	  },
	  getNeighbourTiles: function (b, c, d, e) {
		switch (e) {
		  case "left":
			return [{
			  x: c - 1,
			  y: d
			}];
		  case "right":
			return [{
			  x: c + 1,
			  y: d
			}];
		  case "up":
			return [{
			  x: c,
			  y: d - 1
			}];
		  case "down":
			return [{
			  x: c,
			  y: d + 1
			}];
		  case "topL":
			return [{
			  x: c,
			  y: d - 1
			}, {
			  x: c - 1,
			  y: d
			}, {
			  x: c - 1,
			  y: d - 1
			}];
		  case "topR":
			return [{
			  x: c,
			  y: d - 1
			}, {
			  x: c + 1,
			  y: d
			}, {
			  x: c + 1,
			  y: d - 1
			}];
		  case "bottomL":
			return [{
			  x: c,
			  y: d + 1
			}, {
			  x: c - 1,
			  y: d
			}, {
			  x: c - 1,
			  y: d + 1
			}];
		  case "bottomR":
			return [{
			  x: c,
			  y: d + 1
			}, {
			  x: c + 1,
			  y: d
			}, {
			  x: c + 1,
			  y: d + 1
			}];
		}
	  },
	  checkNeighbour: function (b, c, d) {
		var e = [];
		0 != this.checkArr(b, c - 1, d) && e.push("left");
		0 != this.checkArr(b, c, d + 1) && e.push("down");
		0 != this.checkArr(b, c + 1, d) && e.push("right");
		0 != this.checkArr(b, c, d - 1) && e.push("up");
		return e;
	  },
	  checkArr: function (b, c, d) {
		return void 0 == b[d] ? 0 : void 0 == b[d][c] ? 0 : b[d][c];
	  },
	  createWorldFromCollisionMap: function (b, c) {
		var d = new Box2D.Common.Math.b2Vec2(0, 0),
		  d = new Box2D.Common.Math.b2Vec2(0, ig.game.gravity * Box2D.SCALE);
		world = new Box2D.Dynamics.b2World(d, !0);
		for (var d = void 0 != c ? c : this._shapesFromCollisionMap(this.collisionMap), e = 0; e < d.length; e++) {
		  var f = d[e],
			j = f.settings.size.x,
			n = f.settings.size.y,
			m = f.settings.vertices,
			g = new Box2D.Dynamics.b2BodyDef();
		  g.position.Set(f.x * Box2D.SCALE + j / 2 * Box2D.SCALE, f.y * Box2D.SCALE + n / 2 * Box2D.SCALE);
		  j = world.CreateBody(g);
		  f = new Box2D.Collision.Shapes.b2PolygonShape();
		  f.SetAsArray(m, m.length);
		  j.CreateFixture2(f);
		}
		return world;
	  },
	  setupContactListener: function () {
		var b = function (b, c, f) {
			var j = c.GetFixtureA().GetBody().entity,
			  n = c.GetFixtureB().GetBody().entity;
			if (j && n) j[b](n, c, f), n[b](j, c, f);else if (j && !n) j[b](null, c, f);else if (n && !j) n[b](null, c, f);
		  },
		  c = new Box2D.Dynamics.b2ContactListener();
		c.BeginContact = function (c) {
		  b("beginContact", c);
		};
		c.EndContact = function (c) {
		  b("endContact", c);
		};
		c.PostSolve = function (c, e) {
		  b("postSolve", c, e);
		};
		c.PreSolve = function (c, e) {
		  b("preSolve", c, e);
		};
		ig.world.SetContactListener(c);
	  },
	  _shapesFromCollisionMap: function (b) {
		var c = [];
		if (b instanceof ig.CollisionMap) {
		  var d = ig.copy(b.data),
			e = b.tilesize,
			f = b.width,
			j = b.height,
			n,
			m,
			g,
			s,
			A,
			B,
			C,
			D,
			F,
			G;
		  for (B = 0; B < j; B++) for (A = 0; A < f; A++) {
			G = this._shapeFromTile(b, A, B);
			F = {
			  id: b.data[B][A],
			  ix: A,
			  iy: B,
			  x: A * e,
			  y: B * e,
			  width: e,
			  height: e,
			  shape: G
			};
			if (0 < G.vertices.length) {
			  m = [];
			  n = G.vertices;
			  g = G.segments;
			  C = 0;
			  for (D = g.length; C < D; C++) {
				s = g[C];
				var u = n[s.a],
				  H = F.width / 20,
				  M = F.height / 20;
				m[s.a] = {
				  x: u.x.map(0, 1, -H, H),
				  y: u.y.map(0, 1, -M, M)
				};
			  }
			  G.vertices = m;
			  G.vertices[G.vertices.length - 1].x === G.vertices[0].x && G.vertices[G.vertices.length - 1].y === G.vertices[0].y && G.vertices.pop();
			  n = {
				id: F.id,
				settings: {
				  size: {
					x: F.width,
					y: F.height
				  },
				  vertices: ig.copy(G.vertices)
				},
				x: F.x,
				y: F.y,
				tile: {
				  x: A,
				  y: B
				}
			  };
			  c.push(n);
			}
			d[B][A] = F;
		  }
		}
		return c;
	  },
	  _shapeFromTile: function (b, c, d) {
		var e;
		e = b.data[d][c];
		b = this._verticesFromTile(b, c, d);
		var f;
		if (b) if (this.defaultTileSegmentsDef[e]) f = this.defaultTileSegmentsDef[e];else {
		  this.defaultTileSegmentsDef[e] = f = [];
		  e = 0;
		  for (c = b.length; e < c; e++) {
			var j = b[e];
			d = e === c - 1 ? 0 : e + 1;
			var n = b[d],
			  m = n.x - j.x,
			  j = n.y - j.y,
			  n = Math.sqrt(m * m + j * j);
			f.push({
			  a: e,
			  b: d,
			  normal: {
				x: j / n,
				y: -m / n
			  }
			});
		  }
		}
		return {
		  vertices: b,
		  segments: f || []
		};
	  },
	  _verticesFromTile: function (b, c, d) {
		c = b.data[d][c];
		if (this.defaultTileVerticesDef[c]) d = this.defaultTileVerticesDef[c];else if (1 === c) d = [{
		  x: 0,
		  y: 0
		}, {
		  x: 1,
		  y: 0
		}, {
		  x: 1,
		  y: 1
		}, {
		  x: 0,
		  y: 1
		}];else {
		  d = [];
		  if (b = b.tiledef[c]) {
			var e = d[0] = {
				x: b[0],
				y: b[1]
			  },
			  f = d[1] = {
				x: b[2],
				y: b[3]
			  };
			b = e.x;
			var e = e.y,
			  j = f.x,
			  f = f.y,
			  n = j - b,
			  m = f - e,
			  g = d[2] = {
				x: 0 > m ? 1 : 0,
				y: 0 < n ? 1 : 0
			  },
			  s = g.x,
			  g = g.y,
			  A;
			A = !1;
			if (1 > Math.abs(n) && 1 > Math.abs(m)) {
			  var n = _utv2.pointQuadrant(b, e, 0.5, 0.5),
				m = _utv2.pointQuadrant(j, f, 0.5, 0.5),
				B = _utv2.pointQuadrant(s, g, 0.5, 0.5);
			  !(n & B) && !(m & B) && (A = !0);
			}
			!0 === A ? (s !== g ? (A = s, m = g, 1 == s ? (g = 1, n = 0) : (g = 0, n = 1)) : (n = s, m = 1 == s ? A = 0 : A = 1), d[3] = {
			  x: A,
			  y: g
			}, d[4] = {
			  x: n,
			  y: m
			}) : (s !== g ? (A = s, m = g, 1 == s ? (g = Math.max(e, f), n = Math.min(b, j)) : (g = Math.min(e, f), n = Math.max(b, j))) : (n = s, 1 == s ? (A = Math.min(b, j), m = Math.min(e, f)) : (A = Math.max(b, j), m = Math.max(e, f))), A === b && g === e || A === j && g === f ? n === b && m === e || n === j && m === f || (d[3] = {
			  x: n,
			  y: m
			}) : d[3] = {
			  x: A,
			  y: g
			});
			d = this._pointsToConvexHull(d);
		  }
		  this.defaultTileVerticesDef[c] = d;
		}
		return d;
	  },
	  _pointsToConvexHull: function (b) {
		if (3 > b.length) return b;
		var c,
		  d,
		  e = 0,
		  f = b[e],
		  j;
		c = 1;
		for (d = b.length; c < d; c++) j = b[c], j.y === f.y ? j.x < f.x && (e = c, f = j) : j.y < f.y && (e = c, f = j);
		var n = [],
		  m;
		c = 0;
		for (d = b.length; c < d; c++) c !== e && (j = b[c], m = {
		  x: j.x,
		  y: j.y
		}, m.angle = Math.atan((j.y - f.y) / (j.x - f.x)), 0 > m.angle && (m.angle += Math.PI), m.distance = (j.x - f.x) * (j.x - f.x) + (j.y - f.y) * (j.y - f.y), m.index = c, n.push(m));
		n.sort(function (b, c) {
		  return b.angle < c.angle ? -1 : b.angle > c.angle ? 1 : b.distance < c.distance ? -1 : b.distance > c.distance ? 1 : 0;
		});
		n.unshift(n[n.length - 1], {
		  x: f.x,
		  y: f.y,
		  index: e
		});
		e = 2;
		c = 3;
		for (d = b.length; c <= d; c++) {
		  for (; 0 >= this._pointsCW(n[e - 1], n[e], n[c]);) e--;
		  e++;
		  f = n[c];
		  n[c] = n[e];
		  n[e] = f;
		}
		d = [];
		for (c = 0; c <= e; c++) d[c] = b[n[c].index];
		return d;
	  },
	  _pointsCW: function (b, c, d) {
		return (c.x - b.x) * (d.y - b.y) - (c.y - b.y) * (d.x - b.x);
	  }
	});
	Box2D.Common.b2Settings.b2_maxTranslation = 10;
	Box2D.Common.b2Settings.b2_maxTranslationSquared = 100;
	Box2D.Common.b2Settings.b2_velocityThreshold = 1;
  });
  ig.baked = !0;
  ig.module("plugins.patches.webkit-image-smoothing-patch").defines(function () {
	ig.System && (ig.System.SCALE = {
	  CRISP: function (b, c) {
		c.imageSmoothingEnabled = c.msImageSmoothingEnabled = c.mozImageSmoothingEnabled = c.oImageSmoothingEnabled = !1;
		b.style.imageRendering = "-moz-crisp-edges";
		b.style.imageRendering = "-o-crisp-edges";
		b.style.imageRendering = "-webkit-optimize-contrast";
		b.style.imageRendering = "crisp-edges";
		b.style.msInterpolationMode = "nearest-neighbor";
	  },
	  SMOOTH: function (b, c) {
		c.imageSmoothingEnabled = c.msImageSmoothingEnabled = c.mozImageSmoothingEnabled = c.oImageSmoothingEnabled = !0;
		b.style.imageRendering = "";
		b.style.msInterpolationMode = "";
	  }
	}, ig.System.scaleMode = ig.System.SCALE.SMOOTH);
  });
  ig.baked = !0;
  ig.module("plugins.patches.windowfocus-onMouseDown-patch").requires("impact.input").defines(function () {
	var b = !1;
	try {
	  b = window.self !== window.top, !1 === b && (b = 0 < window.frames.length);
	} catch (c) {
	  b = !0;
	}
	ig.Input.inject({
	  keydown: function (c) {
		var e = c.target.tagName;
		if (!("INPUT" == e || "TEXTAREA" == e)) if (e = "keydown" == c.type ? c.keyCode : 2 == c.button ? ig.KEY.MOUSE2 : ig.KEY.MOUSE1, b && 0 > e && window.focus(), ("touchstart" == c.type || "mousedown" == c.type) && this.mousemove(c), e = this.bindings[e]) this.actions[e] = !0, this.locks[e] || (this.presses[e] = !0, this.locks[e] = !0), c.stopPropagation(), c.preventDefault();
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.handlers.dom-handler").defines(function () {
	ig.DomHandler = ig.Class.extend({
	  JQUERYAVAILABLE: !1,
	  init: function () {
		this.JQUERYAVAILABLE = this._jqueryAvailable();
	  },
	  _jqueryAvailable: function () {
		return "undefined" !== typeof jQuery;
	  },
	  addEvent: function (b, c, d, e) {
		if (this.JQUERYAVAILABLE) b.on(c, d);else b.addEventListener(c, d, e);
	  },
	  create: function (b) {
		return this.JQUERYAVAILABLE ? $("<" + b + ">") : ig.$new(b);
	  },
	  getElementByClass: function (b) {
		return this.JQUERYAVAILABLE ? $("." + b) : document.getElementsByClassName(b);
	  },
	  getElementById: function (b) {
		return this.JQUERYAVAILABLE ? 0 < $(b).length ? $(b) : null : ig.$(b);
	  },
	  appendChild: function (b, c) {
		this.JQUERYAVAILABLE ? b.append(c) : b.appendChild(c);
	  },
	  appendToBody: function (b) {
		this.JQUERYAVAILABLE ? $("body").append(b) : document.body.appendChild(b);
	  },
	  resize: function (b, c, d) {
		if (this.JQUERYAVAILABLE) b.width(c.toFixed(2)), b.height(d.toFixed(2));else {
		  var e = b.style.visibility;
		  c = "width:" + c.toFixed(2) + "px; height:" + d.toFixed(2) + "px;";
		  this.attr(b, "style", c);
		  b.style.visibility = e;
		}
	  },
	  resizeOffsetLeft: function (b, c, d, e) {
		if (this.JQUERYAVAILABLE) b.width(c.toFixed(2)), b.height(d.toFixed(2)), b.css("left", e);else {
		  var f = b.style.visibility;
		  c = "width:" + c.toFixed(2) + "px; height:" + d.toFixed(2) + "px; left: " + e.toFixed(2) + "px;";
		  this.attr(b, "style", c);
		  b.style.visibility = f;
		}
	  },
	  resizeOffset: function (b, c, d, e, f) {
		if (this.JQUERYAVAILABLE) b.width(c.toFixed(2)), b.height(d.toFixed(2)), b.css("left", e), b.css("top", f);else {
		  var j = b.style.visibility;
		  c = "width:" + c.toFixed(2) + "px; height:" + d.toFixed(2) + "px; left: " + e.toFixed(2) + "px; top: " + f.toFixed(2) + "px;";
		  this.attr(b, "style", c);
		  b.style.visibility = j;
		}
	  },
	  css: function (b, c) {
		if (this.JQUERYAVAILABLE) b.css(c);else {
		  var d = "",
			e;
		  for (e in c) d += e + ":" + c[e] + ";";
		  this.attr(b, "style", d);
		}
	  },
	  getOffsets: function (b) {
		return this.JQUERYAVAILABLE ? (b = b.offset(), {
		  left: b.left,
		  top: b.top
		}) : {
		  left: b.offsetLeft,
		  top: b.offsetTop
		};
	  },
	  attr: function (b, c, d) {
		if ("undefined" === typeof d) return this.JQUERYAVAILABLE ? b.attr(c) : b.getAttribute(c);
		this.JQUERYAVAILABLE ? b.attr(c, d) : b.setAttribute(c, d);
	  },
	  show: function (b) {
		this.JQUERYAVAILABLE ? (b.show(), b.css("visibility", "visible")) : b && (b.style ? b.style.visibility = "visible" : b[0] && (b[0].style.visibility = "visible"));
	  },
	  hide: function (b) {
		this.JQUERYAVAILABLE ? (b.hide(), b.css("visibility", "hidden")) : b && (b.style ? b.style.visibility = "hidden" : b[0] && (b[0].style.visibility = "hidden"));
	  },
	  getQueryVariable: function (b) {
		for (var c = window.location.search.substring(1).split("&"), d = 0; d < c.length; d++) {
		  var e = c[d].split("=");
		  if (decodeURIComponent(e[0]) == b) return decodeURIComponent(e[1]);
		}
	  },
	  forcedDeviceDetection: function () {
		var b = this.getQueryVariable("device");
		if (b) switch (b) {
		  case "mobile":
			console.log("serving mobile version ...");
			ig.ua.mobile = !0;
			break;
		  case "desktop":
			console.log("serving desktop version ...");
			ig.ua.mobile = !1;
			break;
		  default:
			console.log("serving universal version ...");
		} else console.log("serving universal version ...");
	  },
	  forcedDeviceRotation: function () {
		var b = this.getQueryVariable("force-rotate");
		if (b) switch (b) {
		  case "portrait":
			console.log("force rotate to portrait");
			window.orientation = 0;
			break;
		  case "landscape":
			console.log("force rotate to horizontal");
			window.orientation = 90;
			break;
		  default:
			alert("wrong command/type in param force-rotate. Defaulting value to portrait"), window.orientation = 0;
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.data.vector").defines(function () {
	Vector2 = function (b, c) {
	  this.x = b || 0;
	  this.y = c || 0;
	};
	Vector2.prototype = {
	  valType: "number",
	  neg: function () {
		this.x = -this.x;
		this.y = -this.y;
		return this;
	  },
	  row: function (b) {
		typeof b === this.valType && (this.y = b);
		return this.y;
	  },
	  col: function (b) {
		typeof b === this.valType && (this.x = b);
		return this.x;
	  },
	  add: function (b) {
		b instanceof Vector2 ? (this.x += b.x, this.y += b.y) : (this.x += b, this.y += b);
		return this;
	  },
	  sub: function (b) {
		b instanceof Vector2 ? (this.x -= b.x, this.y -= b.y) : (this.x -= b, this.y -= b);
		return this;
	  },
	  mul: function (b) {
		b instanceof Vector2 ? (this.x *= b.x, this.y *= b.y) : (this.x *= b, this.y *= b);
		return this;
	  },
	  div: function (b) {
		b instanceof Vector2 ? (0 != b.x && (this.x /= b.x), 0 != b.y && (this.y /= b.y)) : 0 != b && (this.x /= b, this.y /= b);
		return this;
	  },
	  equals: function (b) {
		return this.x == b.x && this.y == b.y;
	  },
	  dot: function (b) {
		return this.x * b.x + this.y * b.y;
	  },
	  cross: function (b) {
		return this.x * b.y - this.y * b.x;
	  },
	  length: function () {
		return Math.sqrt(this.dot(this));
	  },
	  norm: function () {
		return this.divide(this.length());
	  },
	  min: function () {
		return Math.min(this.x, this.y);
	  },
	  max: function () {
		return Math.max(this.x, this.y);
	  },
	  toAngles: function () {
		return -Math.atan2(-this.y, this.x);
	  },
	  angleTo: function (b) {
		return Math.acos(this.dot(b) / (this.length() * b.length()));
	  },
	  toArray: function (b) {
		return [this.x, this.y].slice(0, b || 2);
	  },
	  clone: function () {
		return new Vector2(this.x, this.y);
	  },
	  set: function (b, c) {
		this.x = b;
		this.y = c;
		return this;
	  },
	  unit: function () {
		var b = this.length();
		if (0 < b) return new Vector2(this.x / b, this.y / b);
		throw "Divide by 0 error in unitVector function of vector:" + this;
	  },
	  turnRight: function () {
		var b = this.x;
		this.x = -this.y;
		this.y = b;
		return this;
	  },
	  turnLeft: function () {
		var b = this.x;
		this.x = this.y;
		this.y = -b;
		return this;
	  },
	  rotate: function (b) {
		var c = this.clone();
		this.x = c.x * Math.cos(b) - c.y * Math.sin(b);
		this.y = c.x * Math.sin(b) + c.y * Math.cos(b);
		return this;
	  }
	};
	Vector2.negative = function (b) {
	  return new Vector2(-b.x, -b.y);
	};
	Vector2.add = function (b, c) {
	  return c instanceof Vector2 ? new Vector2(b.x + c.x, b.y + c.y) : new Vector2(b.x + v, b.y + v);
	};
	Vector2.subtract = function (b, c) {
	  return c instanceof Vector2 ? new Vector2(b.x - c.x, b.y - c.y) : new Vector2(b.x - v, b.y - v);
	};
	Vector2.multiply = function (b, c) {
	  return c instanceof Vector2 ? new Vector2(b.x * c.x, b.y * c.y) : new Vector2(b.x * v, b.y * v);
	};
	Vector2.divide = function (b, c) {
	  return c instanceof Vector2 ? new Vector2(b.x / c.x, b.y / c.y) : new Vector2(b.x / v, b.y / v);
	};
	Vector2.equals = function (b, c) {
	  return b.x == c.x && b.y == c.y;
	};
	Vector2.dot = function (b, c) {
	  return b.x * c.x + b.y * c.y;
	};
	Vector2.cross = function (b, c) {
	  return b.x * c.y - b.y * c.x;
	};
  });
  ig.baked = !0;
  ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function () {
	ig.SizeHandler = ig.Class.extend({
	  portraitMode: !1,
	  disableStretchToFitOnMobileFlag: !1,
	  enableStretchToFitOnAntiPortraitModeFlag: !0,
	  enableScalingLimitsOnMobileFlag: !1,
	  minScalingOnMobile: 0,
	  maxScalingOnMobile: 1,
	  enableStretchToFitOnDesktopFlag: !1,
	  enableScalingLimitsOnDesktopFlag: !1,
	  minScalingOnDesktop: 0,
	  maxScalingOnDesktop: 1,
	  desktop: {
		actualSize: new Vector2(window.innerWidth, window.innerHeight),
		actualResolution: new Vector2(960, 540)
	  },
	  mobile: {
		actualSize: new Vector2(window.innerWidth, window.innerHeight),
		actualResolution: new Vector2(960, 540)
	  },
	  windowSize: new Vector2(window.innerWidth, window.innerHeight),
	  scaleRatioMultiplier: new Vector2(1, 1),
	  sizeRatio: new Vector2(1, 1),
	  scale: 1,
	  domHandler: null,
	  dynamicClickableEntityDivs: {},
	  coreDivsToResize: ["#canvas", "#play", "#orientate"],
	  adsToResize: {
		MobileAdInGamePreroll: {
		  "box-width": _SETTINGS.Ad.Mobile.Preroll.Width + 2,
		  "box-height": _SETTINGS.Ad.Mobile.Preroll.Height + 20
		},
		MobileAdInGameEnd: {
		  "box-width": _SETTINGS.Ad.Mobile.End.Width + 2,
		  "box-height": _SETTINGS.Ad.Mobile.End.Height + 20
		},
		MobileAdInGamePreroll2: {
		  "box-width": _SETTINGS.Ad.Mobile.Preroll.Width + 2,
		  "box-height": _SETTINGS.Ad.Mobile.Preroll.Height + 20
		},
		MobileAdInGameEnd2: {
		  "box-width": _SETTINGS.Ad.Mobile.End.Width + 2,
		  "box-height": _SETTINGS.Ad.Mobile.End.Height + 20
		},
		MobileAdInGamePreroll3: {
		  "box-width": _SETTINGS.Ad.Mobile.Preroll.Width + 2,
		  "box-height": _SETTINGS.Ad.Mobile.Preroll.Height + 20
		},
		MobileAdInGameEnd3: {
		  "box-width": _SETTINGS.Ad.Mobile.End.Width + 2,
		  "box-height": _SETTINGS.Ad.Mobile.End.Height + 20
		}
	  },
	  init: function (b) {
		this.domHandler = b;
		if ("undefined" === typeof b) throw "undefined Dom Handler for Size Handler";
		this.sizeCalcs();
		this.eventListenerSetup();
		this.samsungFix();
	  },
	  sizeCalcs: function () {
		this.windowSize = new Vector2(window.innerWidth, window.innerHeight);
		if (ig.ua.mobile) {
		  this.mobile.actualSize = new Vector2(window.innerWidth, window.innerHeight);
		  var b = new Vector2(this.mobile.actualResolution.x, this.mobile.actualResolution.y);
		  this.scaleRatioMultiplier = new Vector2(this.mobile.actualSize.x / b.x, this.mobile.actualSize.y / b.y);
		  if (this.disableStretchToFitOnMobileFlag) {
			var c = Math.min(this.scaleRatioMultiplier.x, this.scaleRatioMultiplier.y);
			this.enableScalingLimitsOnMobileFlag && (c > this.maxScalingOnMobile && (c = this.maxScalingOnMobile), c < this.maxScalingOnMobile && (c = this.maxScalingOnMobile));
			this.mobile.actualSize.x = b.x * c;
			this.mobile.actualSize.y = b.y * c;
			this.scaleRatioMultiplier.x = c;
			this.scaleRatioMultiplier.y = c;
		  } else this.sizeRatio.x = this.scaleRatioMultiplier.x, this.sizeRatio.y = this.scaleRatioMultiplier.y, this.scaleRatioMultiplier.x = 1, this.scaleRatioMultiplier.y = 1;
		} else this.desktop.actualSize = new Vector2(window.innerWidth, window.innerHeight), b = new Vector2(this.desktop.actualResolution.x, this.desktop.actualResolution.y), this.scaleRatioMultiplier = new Vector2(this.desktop.actualSize.x / b.x, this.desktop.actualSize.y / b.y), this.enableStretchToFitOnDesktopFlag ? (this.sizeRatio.x = this.scaleRatioMultiplier.x, this.sizeRatio.y = this.scaleRatioMultiplier.y, this.scaleRatioMultiplier.x = 1, this.scaleRatioMultiplier.y = 1) : (c = Math.min(this.scaleRatioMultiplier.x, this.scaleRatioMultiplier.y), this.enableScalingLimitsOnDesktopFlag && (c > this.maxScalingOnDesktop && (c = this.maxScalingOnDesktop), c < this.minScalingOnDesktop && (c = this.minScalingOnDesktop)), this.desktop.actualSize.x = b.x * c, this.desktop.actualSize.y = b.y * c, this.scaleRatioMultiplier.x = c, this.scaleRatioMultiplier.y = c);
	  },
	  resizeLayers: function () {
		for (var b = 0; b < this.coreDivsToResize.length; b++) {
		  var c = ig.domHandler.getElementById(this.coreDivsToResize[b]);
		  if (ig.ua.mobile) {
			if (this.disableStretchToFitOnMobileFlag) {
			  var d = Math.floor(ig.sizeHandler.windowSize.x / 2 - ig.sizeHandler.mobile.actualSize.x / 2),
				e = Math.floor(ig.sizeHandler.windowSize.y / 2 - ig.sizeHandler.mobile.actualSize.y / 2);
			  0 > d && (d = 0);
			  0 > e && (e = 0);
			  ig.domHandler.resizeOffset(c, Math.floor(ig.sizeHandler.mobile.actualSize.x), Math.floor(ig.sizeHandler.mobile.actualSize.y), d, e);
			  var f = !1;
			  if (this.portraitMode ? window.innerHeight < window.innerWidth : window.innerHeight > window.innerWidth) if (this.enableStretchToFitOnAntiPortraitModeFlag) ig.domHandler.resizeOffset(c, Math.floor(window.innerWidth), Math.floor(window.innerHeight), 0, 0);else {
				var f = new Vector2(window.innerWidth / this.mobile.actualResolution.y, window.innerHeight / this.mobile.actualResolution.x),
				  d = Math.min(f.x, f.y),
				  f = this.mobile.actualResolution.y * d,
				  j = this.mobile.actualResolution.x * d,
				  d = Math.floor(ig.sizeHandler.windowSize.x / 2 - f / 2),
				  e = Math.floor(ig.sizeHandler.windowSize.y / 2 - j / 2);
				0 > d && (d = 0);
				0 > e && (e = 0);
				ig.domHandler.resizeOffset(c, Math.floor(f), Math.floor(j), d, e);
			  }
			} else ig.domHandler.resize(c, Math.floor(ig.sizeHandler.mobile.actualSize.x), Math.floor(ig.sizeHandler.mobile.actualSize.y));
		  } else this.enableStretchToFitOnDesktopFlag ? ig.domHandler.resize(c, Math.floor(ig.sizeHandler.desktop.actualSize.x), Math.floor(ig.sizeHandler.desktop.actualSize.y)) : (d = Math.floor(ig.sizeHandler.windowSize.x / 2 - ig.sizeHandler.desktop.actualSize.x / 2), e = Math.floor(ig.sizeHandler.windowSize.y / 2 - ig.sizeHandler.desktop.actualSize.y / 2), 0 > d && (d = 0), 0 > e && (e = 0), ig.domHandler.resizeOffset(c, Math.floor(ig.sizeHandler.desktop.actualSize.x), Math.floor(ig.sizeHandler.desktop.actualSize.y), d, e));
		}
		for (var n in this.adsToResize) b = ig.domHandler.getElementById("#" + n), c = ig.domHandler.getElementById("#" + n + "-Box"), f = (window.innerWidth - this.adsToResize[n]["box-width"]) / 2 + "px", d = (window.innerHeight - this.adsToResize[n]["box-height"]) / 2 + "px", b && ig.domHandler.css(b, {
		  width: window.innerWidth,
		  height: window.innerHeight
		}), c && ig.domHandler.css(c, {
		  left: f,
		  top: d
		});
		for (n in this.dynamicClickableEntityDivs) {
		  b = Math.min(ig.sizeHandler.scaleRatioMultiplier.x, ig.sizeHandler.scaleRatioMultiplier.y);
		  c = ig.domHandler.getElementById("#" + n);
		  if (ig.ua.mobile) var m = this.dynamicClickableEntityDivs[n].entity_pos_x,
			j = this.dynamicClickableEntityDivs[n].entity_pos_y,
			d = this.dynamicClickableEntityDivs[n].width,
			f = this.dynamicClickableEntityDivs[n].height,
			e = Math.floor(m * this.scaleRatioMultiplier.x) + "px",
			j = Math.floor(j * this.scaleRatioMultiplier.y) + "px",
			d = Math.floor(d * this.scaleRatioMultiplier.x) + "px",
			f = Math.floor(f * this.scaleRatioMultiplier.y) + "px";else var f = ig.domHandler.getElementById("#canvas"),
			f = ig.domHandler.getOffsets(f),
			e = f.left,
			g = f.top,
			m = this.dynamicClickableEntityDivs[n].entity_pos_x,
			j = this.dynamicClickableEntityDivs[n].entity_pos_y,
			d = this.dynamicClickableEntityDivs[n].width,
			f = this.dynamicClickableEntityDivs[n].height,
			e = Math.floor(e + m * b) + "px",
			j = Math.floor(g + j * b) + "px",
			d = Math.floor(d * b) + "px",
			f = Math.floor(f * b) + "px";
		  ig.domHandler.css(c, {
			"float": "left",
			position: "absolute",
			left: e,
			top: j,
			width: d,
			height: f,
			"z-index": 3
		  });
		  this.dynamicClickableEntityDivs[n]["font-size"] && ig.domHandler.css(c, {
			"font-size": this.dynamicClickableEntityDivs[n]["font-size"] * b + "px"
		  });
		}
	  },
	  resize: function () {
		this.sizeCalcs();
		this.resizeLayers();
	  },
	  reorient: function () {
		console.log("changing orientation ...");
		if (ig.ua.mobile) {
		  var b = !1,
			b = this.portraitMode ? window.innerHeight < window.innerWidth : window.innerHeight > window.innerWidth,
			c = this.domHandler.getElementById("#orientate"),
			d = this.domHandler.getElementById("#game");
		  b ? (this.domHandler.show(c), this.domHandler.hide(d), console.log("portrait" + window.innerWidth + "," + window.innerHeight)) : (this.domHandler.show(d), this.domHandler.hide(c), console.log("landscape" + window.innerWidth + "," + window.innerHeight));
		}
		ig.ua.mobile ? (this.resize(), this.resizeAds()) : this.resize();
	  },
	  resizeAds: function () {
		for (var b in this.adsToResize) {
		  var c = ig.domHandler.getElementById("#" + b),
			d = ig.domHandler.getElementById("#" + b + "-Box"),
			e = (window.innerWidth - this.adsToResize[b]["box-width"]) / 2 + "px",
			f = (window.innerHeight - this.adsToResize[b]["box-height"]) / 2 + "px";
		  c && ig.domHandler.css(c, {
			width: window.innerWidth,
			height: window.innerHeight
		  });
		  d && ig.domHandler.css(d, {
			left: e,
			top: f
		  });
		}
	  },
	  samsungFix: function () {
		ig.ua.android && !(4.2 > parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android") + 8, navigator.userAgent.indexOf("Android") + 11))) && !(0 > navigator.userAgent.indexOf("GT")) && !(0 < navigator.userAgent.indexOf("Chrome")) && !(0 < navigator.userAgent.indexOf("Firefox")) && (document.addEventListener("touchstart", function (b) {
		  b.preventDefault();
		  return !1;
		}, !1), document.addEventListener("touchmove", function (b) {
		  b.preventDefault();
		  return !1;
		}, !1), document.addEventListener("touchend", function (b) {
		  b.preventDefault();
		  return !1;
		}, !1));
	  },
	  orientationInterval: null,
	  orientationTimeout: null,
	  orientationHandler: function () {
		this.reorient();
		window.scrollTo(0, 1);
	  },
	  orientationDelayHandler: function () {
		null == this.orientationInterval && (this.orientationInterval = window.setInterval(this.orientationHandler.bind(this), 100));
		null == this.orientationTimeout && (this.orientationTimeout = window.setTimeout(function () {
		  this.clearAllIntervals();
		}.bind(this), 2E3));
	  },
	  clearAllIntervals: function () {
		window.clearInterval(this.orientationInterval);
		this.orientationInterval = null;
		window.clearTimeout(this.orientationTimeout);
		this.orientationTimeout = null;
	  },
	  eventListenerSetup: function () {
		ig.ua.iOS ? (window.addEventListener("orientationchange", this.orientationDelayHandler.bind(this)), window.addEventListener("resize", this.orientationDelayHandler.bind(this))) : (window.addEventListener("orientationchange", this.orientationHandler.bind(this)), window.addEventListener("resize", this.orientationHandler.bind(this)));
		document.ontouchmove = function (b) {
		  window.scrollTo(0, 1);
		  b.preventDefault();
		};
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.handlers.api-handler").defines(function () {
	ig.ApiHandler = ig.Class.extend({
	  apiAvailable: {
		MJSPreroll: function () {
		  ig.ua.mobile && ig.domHandler.JQUERYAVAILABLE && _SETTINGS && _SETTINGS.Ad.Mobile.Preroll.Enabled && MobileAdInGamePreroll.Initialize();
		},
		MJSHeader: function () {
		  ig.ua.mobile && ig.domHandler.JQUERYAVAILABLE && _SETTINGS.Ad.Mobile.Header.Enabled && MobileAdInGameHeader.Initialize();
		},
		MJSFooter: function () {
		  ig.ua.mobile && ig.domHandler.JQUERYAVAILABLE && _SETTINGS.Ad.Mobile.Footer.Enabled && MobileAdInGameFooter.Initialize();
		},
		MJSEnd: function () {
		  ig.ua.mobile && ig.domHandler.JQUERYAVAILABLE && _SETTINGS.Ad.Mobile.End.Enabled && MobileAdInGameEnd.Initialize();
		}
	  },
	  run: function (b, c) {
		if (this.apiAvailable[b]) this.apiAvailable[b](c);
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.sound-player").defines(function () {
	SoundPlayer = ig.Class.extend({
	  tagName: "SoundPlayer",
	  stayMuteFlag: !1,
	  debug: !1,
	  init: function () {
		this.debug && console.log(this.tagName);
	  },
	  play: function (b) {
		this.debug && console.log("play sound ", b);
	  },
	  stop: function () {
		this.debug && console.log("stop sound ");
	  },
	  volume: function () {
		this.debug && console.log("set volume");
	  },
	  mute: function (b) {
		this.debug && console.log("mute");
		"undefined" === typeof b ? this.stayMuteFlag = !0 : b && (this.stayMuteFlag = !0);
	  },
	  unmute: function (b) {
		this.debug && console.log("unmute");
		"undefined" === typeof b ? this.stayMuteFlag = !1 : b && (this.stayMuteFlag = !1);
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.impact-music-player").requires("plugins.audio.sound-player").defines(function () {
	ImpactMusicPlayer = SoundPlayer.extend({
	  tagName: "ImpactMusicPlayer",
	  bgmPlaying: !1,
	  soundList: {},
	  init: function (b, c) {
		this.parent(b, c);
		for (var d in b) this.soundList[d] = d, ig.music.add(b[d].path + ".*", d);
		c && c.loop && (ig.music.loop = c.loop);
	  },
	  play: function (b) {
		this.stayMuteFlag || (this.bgmPlaying = !0, "undefined" === typeof b ? ig.music.play(b) : ig.music.play());
	  },
	  stop: function () {
		this.bgmPlaying = !1;
		ig.music.pause();
	  },
	  volume: function (b) {
		console.log("impactmusic:", b);
		ig.music.volume = 0 > b ? 0 : isNaN(b) ? 1 : 1 < b ? 1 : b;
	  },
	  getVolume: function () {
		return ig.music.volume;
	  },
	  mute: function (b) {
		this.parent(b);
		this.bgmPlaying && this.stop();
	  },
	  unmute: function (b) {
		this.parent(b);
		this.play();
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.impact-sound-player").requires("plugins.audio.sound-player").defines(function () {
	ImpactSoundPlayer = SoundPlayer.extend({
	  tagName: "ImpactSoundPlayer",
	  soundList: {},
	  init: function (b, c) {
		this.parent(b, c);
		for (var d in b) {
		  var e = new ig.Sound(b[d].path + ".*");
		  this.soundList[d] = e;
		}
	  },
	  play: function (b) {
		this.stayMuteFlag || ("object" === typeof b ? (console.log(b + " exists"), b.play()) : "string" === typeof b && this.soundList[b].play());
	  },
	  stop: function (b) {
		this.parent(b);
		b.stop();
	  },
	  volume: function (b) {
		ig.soundManager.volume = 0 > b ? 0 : isNaN(b) ? 1 : 1 < b ? 1 : b;
	  },
	  getVolume: function () {
		return ig.soundManager.volume;
	  },
	  mute: function (b) {
		this.parent(b);
		ig.Sound.enabled = !1;
	  },
	  unmute: function (b) {
		this.parent(b);
		ig.Sound.enabled = !0;
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.howler-player").requires("plugins.audio.sound-player").defines(function () {
	HowlerPlayer = SoundPlayer.extend({
	  tagName: "HowlerPlayer",
	  soundList: {},
	  init: function (b, c) {
		this.parent(b, c);
		for (var d in b) {
		  var e = b[d].path,
			e = new Howl({
			  src: [e + "." + ig.Sound.FORMAT.OGG.ext, e + "." + ig.Sound.FORMAT.MP3.ext]
			});
		  this.soundList[d] = e;
		}
	  },
	  play: function (b) {
		this.stayMuteFlag || ("object" === typeof b ? b.play() : "string" === typeof b && this.soundList[b].play());
	  },
	  stop: function (b) {
		this.parent(b);
		"object" === typeof b ? b.stop() : "string" === typeof b && this.soundList[b].stop();
	  },
	  volume: function (b) {
		for (var c in this.soundList) {
		  if (0 > b) {
			this.soundList[c].volume(0);
			break;
		  }
		  isNaN(b) ? this.soundList[c].volume(1) : 1 < b ? this.soundList[c].volume(1) : this.soundList[c].volume(b);
		}
	  },
	  getVolume: function () {
		for (var b in this.soundList) return this.soundList[b].volume();
	  },
	  mute: function (b) {
		this.parent(b);
		Howler.mute(!0);
	  },
	  unmute: function (b) {
		this.parent(b);
		Howler.mute(!1);
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.howler-music-player").requires("plugins.audio.sound-player").defines(function () {
	HowlerMusicPlayer = SoundPlayer.extend({
	  tagName: "HowlerMusicPlayer",
	  bgmPlaying: !1,
	  soundList: {},
	  init: function (b, c) {
		this.parent(b, c);
		for (var d in b) {
		  var e = b[d].path,
			e = new Howl({
			  src: [e + "." + ig.Sound.FORMAT.OGG.ext, e + "." + ig.Sound.FORMAT.MP3.ext],
			  loop: !0,
			  autoplay: !1,
			  onend: function () {}.bind(this)
			});
		  this.soundList[d] = e;
		}
	  },
	  play: function (b) {
		if (!this.stayMuteFlag && !this.bgmPlaying) if ("object" === typeof b) this.bgmPlaying = !0, b.play();else if ("string" === typeof b) this.bgmPlaying = !0, this.soundList[b].play();else for (var c in this.soundList) {
		  this.soundList[c].play();
		  this.bgmPlaying = !0;
		  break;
		}
	  },
	  stop: function (b) {
		this.parent(b);
		if (this.bgmPlaying) {
		  for (var c in this.soundList) this.soundList[c].stop();
		  this.bgmPlaying = !1;
		}
	  },
	  volume: function (b) {
		console.log("howler", b);
		for (var c in this.soundList) {
		  if (0 > b) {
			this.soundList[c].volume(0);
			break;
		  }
		  isNaN(b) ? this.soundList[c].volume(1) : 1 < b ? this.soundList[c].volume(1) : this.soundList[c].volume(b);
		}
	  },
	  getVolume: function () {
		for (var b in this.soundList) return this.soundList[b].volume();
	  },
	  mute: function (b) {
		this.parent(b);
		Howler.mute(!0);
	  },
	  unmute: function (b) {
		this.parent(b);
		Howler.mute(!1);
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.jukebox-player").requires("plugins.audio.sound-player").defines(function () {
	JukeboxPlayer = SoundPlayer.extend({
	  tagName: "JukeboxPlayer",
	  bgmPlaying: !1,
	  soundList: {},
	  jukeboxPlayer: null,
	  pausePosition: 0,
	  premuteVolume: 0,
	  minVolume: 0.001,
	  init: function (b, c) {
		this.parent(b, c);
		for (var d in b) {
		  this.soundList[d] = d;
		  var e = b[d].path;
		  this.jukeboxPlayer = new jukebox.Player({
			resources: [e + "." + ig.Sound.FORMAT.OGG.ext, e + "." + ig.Sound.FORMAT.MP3.ext],
			autoplay: !1,
			spritemap: {
			  music: {
				start: b[d].startMp3,
				end: b[d].endMp3,
				loop: !0
			  }
			}
		  });
		}
	  },
	  play: function () {
		this.stayMuteFlag || (this.bgmPlaying = !0, this.pausePosition ? (console.log("resume"), this.jukeboxPlayer.resume(this.pausePosition)) : (console.log("play"), this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start, !0)), this.premuteVolume = this.getVolume());
	  },
	  stop: function () {
		this.bgmPlaying = !1;
		this.pausePosition = this.jukeboxPlayer.pause();
	  },
	  volume: function (b) {
		console.log("jukebox:", b);
		0 >= b ? this.jukeboxPlayer.setVolume(this.minVolume) : isNaN(b) ? this.jukeboxPlayer.setVolume(1) : 1 < b ? this.jukeboxPlayer.setVolume(1) : this.jukeboxPlayer.setVolume(b);
	  },
	  getVolume: function () {
		return this.jukeboxPlayer.getVolume();
	  },
	  mute: function (b) {
		this.parent(b);
		this.bgmPlaying && (console.log("jukebox", this.premuteVolume), this.stayMuteFlag || (this.premuteVolume = this.getVolume()), this.jukeboxPlayer.pause(), this.jukeboxPlayer.setVolume(this.minVolume));
	  },
	  unmute: function (b) {
		this.parent(b);
		this.stayMuteFlag || (console.log("jukebox", this.premuteVolume), this.jukeboxPlayer.setVolume(this.premuteVolume), this.jukeboxPlayer.resume());
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function () {
	WebaudioMusicPlayer = SoundPlayer.extend({
	  tagName: "WebaudioMusicPlayer",
	  bgmPlaying: !1,
	  isSupported: !1,
	  muteFlag: !1,
	  pausedTime: 0,
	  webaudio: null,
	  useHTML5Audio: !1,
	  audio: null,
	  inactiveAudio: null,
	  codecs: null,
	  reinitOnPlay: !1,
	  inputList: null,
	  _volume: 1,
	  soundList: {},
	  init: function (b) {
		this.webaudio = {
		  compatibility: {},
		  gainNode: null,
		  buffer: null,
		  source_loop: {},
		  source_once: {}
		};
		try {
		  Howler && Howler.ctx ? this.webaudio.context = Howler.ctx : ig && ig.webaudio_ctx ? this.webaudio.context = ig.webaudio_ctx : (this.AudioContext = window.AudioContext || window.webkitAudioContext, this.webaudio.context = new this.AudioContext(), ig.webaudio_ctx = this.webaudio.context), this.isSupported = !0;
		} catch (c) {
		  console.log("Web Audio API not supported in this browser."), this.webaudio = null, this.useHTML5Audio = !0;
		}
		if (this.useHTML5Audio) if ("undefined" !== typeof Audio) try {
		  new Audio();
		} catch (d) {
		  this.useHTML5Audio = !1;
		} else this.useHTML5Audio = !1;
		this.useHTML5Audio && (this.audio = new Audio(), this.isSupported = !0, this.initHTML5Audio(b));
		if (!this.isSupported) return null;
		this.webaudio && (this.inputList = b, this.initWebAudio(b));
	  },
	  initWebAudio: function (b) {
		ig.ua.iOS && this.initIOSWebAudioUnlock();
		this.webaudio.gainNode = this.webaudio.context.createGain();
		this.webaudio.gainNode.connect(this.webaudio.context.destination);
		this.webaudio.gainNode.gain.value = this._volume;
		this.webaudio.buffer = null;
		var c = "start",
		  d = "stop",
		  e = this.webaudio.context.createBufferSource();
		"function" !== typeof e.start && (c = "noteOn");
		this.webaudio.compatibility.start = c;
		"function" !== typeof e.stop && (d = "noteOff");
		this.webaudio.compatibility.stop = d;
		for (var f in b) {
		  this.soundList[f] = f;
		  var d = b[f].path,
			c = d + "." + ig.Sound.FORMAT.MP3.ext,
			j = d + "." + ig.Sound.FORMAT.OGG.ext;
		  ig.ua.mobile ? ig.ua.iOS && (j = c) : (d = navigator.userAgent.toLowerCase(), -1 != d.indexOf("safari") && -1 >= d.indexOf("chrome") && (j = c), d.indexOf("win64") && (j = c));
		  var n = new XMLHttpRequest();
		  n.open("GET", j, !0);
		  n.responseType = "arraybuffer";
		  n.onload = function () {
			this.webaudio.context.decodeAudioData(n.response, function (b) {
			  this.webaudio.buffer = b;
			  this.webaudio.source_loop = {};
			  this.bgmPlaying ? this.play(null, !0) : this.stop();
			}.bind(this), function () {
			  console.log("Error decoding audio \"" + j + "\".");
			});
		  }.bind(this);
		  n.send();
		  if (4 == n.readyState && "undefined" !== typeof Audio) {
			this.useHTML5Audio = !0;
			try {
			  new Audio();
			} catch (m) {
			  this.useHTML5Audio = !1;
			}
			this.useHTML5Audio && (console.log("Using HTML5 Audio"), this.webaudio = null, this.audio = new Audio(), this.isSupported = !0, this.initHTML5Audio(b));
		  }
		  break;
		}
	  },
	  initIOSWebAudioUnlock: function () {
		if (this.webaudio) {
		  webaudio = this.webaudio;
		  var b = function () {
			var c = webaudio.context,
			  d = c.createBuffer(1, 1, 22050),
			  e = c.createBufferSource();
			e.buffer = d;
			e.connect(c.destination);
			"undefined" === typeof e.start ? e.noteOn(0) : e.start(0);
			setTimeout(function () {
			  (e.playbackState === e.PLAYING_STATE || e.playbackState === e.FINISHED_STATE) && window.removeEventListener("touchend", b, !1);
			}.bind(this), 0);
		  };
		  window.addEventListener("touchend", b, !1);
		}
	  },
	  initHTML5Audio: function (b) {
		if (this.useHTML5Audio && this.audio) {
		  var c = this.audio;
		  this.codecs = {};
		  this.codecs = {
			mp3: !!c.canPlayType("audio/mpeg;").replace(/^no$/, ""),
			opus: !!c.canPlayType("audio/ogg; codecs=\"opus\"").replace(/^no$/, ""),
			ogg: !!c.canPlayType("audio/ogg; codecs=\"vorbis\"").replace(/^no$/, ""),
			wav: !!c.canPlayType("audio/wav; codecs=\"1\"").replace(/^no$/, ""),
			aac: !!c.canPlayType("audio/aac;").replace(/^no$/, ""),
			m4a: !!(c.canPlayType("audio/x-m4a;") || c.canPlayType("audio/m4a;") || c.canPlayType("audio/aac;")).replace(/^no$/, ""),
			mp4: !!(c.canPlayType("audio/x-mp4;") || c.canPlayType("audio/mp4;") || c.canPlayType("audio/aac;")).replace(/^no$/, ""),
			weba: !!c.canPlayType("audio/webm; codecs=\"vorbis\"").replace(/^no$/, "")
		  };
		  this.is = {
			ff: Boolean(null != window.mozInnerScreenX && /firefox/.test(navigator.userAgent.toLowerCase())),
			ie: Boolean(document.all && !window.opera),
			opera: Boolean(window.opera),
			chrome: Boolean(window.chrome),
			safari: Boolean(!window.chrome && /safari/.test(navigator.userAgent.toLowerCase()) && window.getComputedStyle && !window.globalStorage && !window.opera)
		  };
		  this.playDelay = -60;
		  this.stopDelay = 30;
		  this.is.chrome && (this.playDelay = -25);
		  this.is.chrome && (this.stopDelay = 25);
		  this.is.ff && (this.playDelay = -25);
		  this.is.ff && (this.stopDelay = 85);
		  this.is.opera && (this.playDelay = 5);
		  this.is.opera && (this.stopDelay = 0);
		  for (var d in b) {
			this.soundList[d] = d;
			var e = b[d].path,
			  c = e + "." + ig.Sound.FORMAT.OGG.ext,
			  e = e + "." + ig.Sound.FORMAT.MP3.ext,
			  f = null;
			this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()] ? f = c : this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()] && (f = e);
			if (f) {
			  ig.ua.mobile ? ig.ua.iOS && (f = e) : (b = navigator.userAgent.toLowerCase(), -1 != b.indexOf("safari") && -1 >= b.indexOf("chrome") && (f = e));
			  this.audio.addEventListener("error", function () {
				this.audio.error && 4 === this.audio.error.code && (this.isSupported = !1);
			  }, !1);
			  this.audio.src = f;
			  this.audio._pos = 0;
			  this.audio.preload = "auto";
			  this.audio.volume = this._volume;
			  this.inactiveAudio = new Audio();
			  this.inactiveAudio.src = f;
			  this.inactiveAudio._pos = 0;
			  this.inactiveAudio.preload = "auto";
			  this.inactiveAudio.volume = this._volume;
			  this.inactiveAudio.load();
			  var j = function () {
				this._duration = this.audio.duration;
				this._loaded || (this._loaded = !0);
				this.bgmPlaying ? this.play(null, !0) : this.stop();
				this.audio.removeEventListener("canplaythrough", j, !1);
			  }.bind(this);
			  this.audio.addEventListener("canplaythrough", j, !1);
			  this.audio.load();
			  break;
			}
		  }
		}
	  },
	  play: function (b, c) {
		if (this.isSupported) if (this.bgmPlaying = !0, this.webaudio) {
		  if (!c && this.reinitOnPlay && this.webaudio.source_loop.buffer == this.webaudio.buffer) {
			if (this.webaudio.source_loop._playing && (this.webaudio.source_loop[this.webaudio.compatibility.stop](0), this.webaudio.source_loop._playing = !1, this.pausedTime += this.webaudio.context.currentTime - this.webaudio.source_loop._startTime, this.pausedTime %= this.webaudio.source_loop.buffer.duration, this.webaudio.source_loop._startTime = 0, "noteOn" === this.webaudio.compatibility.start)) this.webaudio.source_once[this.webaudio.compatibility.stop](0);
			try {
			  this.webaudio.context.close();
			  this.webaudio.context = new this.AudioContext();
			  this.webaudio.gainNode = this.webaudio.context.createGain();
			  this.webaudio.gainNode.connect(this.webaudio.context.destination);
			  this.webaudio.gainNode.gain.value = this._volume;
			  var d = "start",
				e = "stop",
				f = this.webaudio.context.createBufferSource();
			  "function" !== typeof f.start && (d = "noteOn");
			  this.webaudio.compatibility.start = d;
			  "function" !== typeof f.stop && (e = "noteOff");
			  this.webaudio.compatibility.stop = e;
			  this.webaudio.source_loop = {};
			  this.play(null, !0);
			} catch (j) {}
		  }
		  if (this.webaudio.buffer) {
			if (!this.muteFlag && (this.bgmPlaying = !0, !this.webaudio.source_loop._playing)) {
			  this.webaudio.source_loop = this.webaudio.context.createBufferSource();
			  this.webaudio.source_loop.buffer = this.webaudio.buffer;
			  this.webaudio.source_loop.loop = !0;
			  this.webaudio.source_loop.connect(this.webaudio.gainNode);
			  if (null == b || isNaN(b)) b = 0, this.pausedTime && (b = this.pausedTime);
			  this.webaudio.source_loop._startTime = this.webaudio.context.currentTime;
			  if ("noteOn" === this.webaudio.compatibility.start) this.webaudio.source_once = this.webaudio.context.createBufferSource(), this.webaudio.source_once.buffer = this.webaudio.buffer, this.webaudio.source_once.connect(this.webaudio.gainNode), this.webaudio.source_once.noteGrainOn(0, b, this.webaudio.buffer.duration - b), this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime + (this.webaudio.buffer.duration - b));else this.webaudio.source_loop[this.webaudio.compatibility.start](0, b);
			  this.webaudio.source_loop._playing = !0;
			}
		  } else this.bgmPlaying = !0;
		} else if (this.audio) {
		  var n = this.audio;
		  if (!this.muteFlag) if (this.bgmPlaying = !0, isNaN(b) && (b = 0, this.pausedTime && (b = this.pausedTime)), d = this._duration - b, this._onEndTimer && (clearTimeout(this._onEndTimer), this._onEndTimer = null), this._onEndTimer = setTimeout(function () {
			this.audio.currentTime = 0;
			this.audio.pause();
			this.pausedTime = 0;
			if (this.inactiveAudio) {
			  var b = this.audio;
			  this.audio = this.inactiveAudio;
			  this.inactiveAudio = b;
			}
			this.play();
		  }.bind(this), 1E3 * d + this.playDelay), 4 === n.readyState || !n.readyState && navigator.isCocoonJS) n.readyState = 4, n.currentTime = b, n.muted = this.muteFlag || n.muted, n.volume = this._volume, setTimeout(function () {
			n.play();
		  }, 0);else {
			clearTimeout(this._onEndTimer);
			this._onEndTimer = null;
			var m = function () {
			  typeof ("function" == this.play) && (this.play(), n.removeEventListener("canplaythrough", m, !1));
			}.bind(this);
			n.addEventListener("canplaythrough", m, !1);
		  }
		}
	  },
	  stop: function () {
		this.bgmPlaying = !1;
		if (this.isSupported) if (this.webaudio) {
		  if (this.webaudio.source_loop._playing && (this.webaudio.source_loop[this.webaudio.compatibility.stop](0), this.webaudio.source_loop._playing = !1, this.pausedTime += this.webaudio.context.currentTime - this.webaudio.source_loop._startTime, this.pausedTime %= this.webaudio.source_loop.buffer.duration, this.webaudio.source_loop._startTime = 0, "noteOn" === this.webaudio.compatibility.start)) this.webaudio.source_once[this.webaudio.compatibility.stop](0);
		} else if (this.audio) {
		  var b = this.audio;
		  4 == b.readyState && (this.pausedTime = b.currentTime, b.currentTime = 0, b.pause(), clearTimeout(this._onEndTimer), this._onEndTimer = null);
		}
	  },
	  volume: function (b) {
		if (isNaN(b) || null == b) return this.getVolume();
		this.isSupported && (this._volume = b, 0 > this._volume ? this._volume = 0 : 1 < this._volume && (this._volume = 1), this.webaudio ? this.webaudio.gainNode && (this.webaudio.gainNode.gain.value = this._volume) : this.audio && (this.audio.volume = this._volume, this.inactiveAudio && (this.inactiveAudio.volume = this._volume)));
	  },
	  getVolume: function () {
		return !this.isSupported ? 0 : this._volume;
	  },
	  mute: function (b) {
		this.parent(b);
		!1 == this.muteFlag && (this.muteFlag = !0, this.bgmPlaying && (this.stop(), this.bgmPlaying = !0));
	  },
	  unmute: function (b) {
		this.parent(b);
		!this.stayMuteFlag && !0 == this.muteFlag && (this.muteFlag = !1, this.bgmPlaying && this.play());
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.sound-info").defines(function () {
	SoundInfo = ig.Class.extend({
	  FORMATS: {
		OGG: ".ogg",
		MP3: ".mp3"
	  },
	  sfx: {
		kittyopeningSound: {
		  path: "media/audio/opening/kittyopening"
		},
		staticSound: {
		  path: "media/audio/play/static"
		},
		openingSound: {
		  path: "media/audio/opening/opening"
		},
		click: {
		  path: "media/audio/click"
		},
		release: {
		  path: "media/audio/release"
		},
		"explosion-1": {
		  path: "media/audio/explosion-1"
		},
		"explosion-2": {
		  path: "media/audio/explosion-2"
		},
		"explosion-3": {
		  path: "media/audio/explosion-3"
		},
		"explosion-4": {
		  path: "media/audio/explosion-4"
		},
		walk: {
		  path: "media/audio/walk",
		  length: 1.62
		},
		run: {
		  path: "media/audio/run",
		  length: 0.9
		},
		"car-slow": {
		  path: "media/audio/car-slow",
		  length: 2
		},
		"car-fast": {
		  path: "media/audio/car-fast",
		  length: 1
		},
		"tank-slow": {
		  path: "media/audio/tank-slow",
		  length: 1.5
		},
		"tank-fast": {
		  path: "media/audio/tank-fast",
		  length: 0.75
		},
		victory: {
		  path: "media/audio/victory",
		  length: 0.575
		},
		star: {
		  path: "media/audio/star",
		  length: 0.575
		},
		lose: {
		  path: "media/audio/lose",
		  length: 2.166
		}
	  },
	  bgm: {
		background: {
		  path: "media/audio/bgm",
		  startOgg: 0,
		  endOgg: 12.311,
		  startMp3: 0,
		  endMp3: 12.311
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player", "plugins.audio.impact-sound-player", "plugins.audio.howler-player", "plugins.audio.howler-music-player", "plugins.audio.jukebox-player", "plugins.audio.webaudio-music-player", "plugins.audio.sound-info").defines(function () {
	ig.SoundHandler = ig.Class.extend({
	  bgmPlayer: null,
	  sfxPlayer: null,
	  focusBlurMute: !1,
	  soundInfo: new SoundInfo(),
	  init: function () {
		console.log("Initiating sound handler");
		this.initWindowHandler();
		ig.ua.mobile ? (this.initPowerButtonFix(), this.bgmPlayer = new WebaudioMusicPlayer(this.soundInfo.bgm, {
		  loop: !0
		}), this.bgmPlayer.isSupported || (this.bgmPlayer = new JukeboxPlayer(this.soundInfo.bgm, {
		  loop: !0
		}))) : (this.bgmPlayer = new WebaudioMusicPlayer(this.soundInfo.bgm, {
		  loop: !0
		}), this.bgmPlayer.isSupported || (this.bgmPlayer = new ImpactMusicPlayer(this.soundInfo.bgm, {
		  loop: !0
		})));
		this.sfxPlayer = new HowlerPlayer(this.soundInfo.sfx);
	  },
	  checkBGM: function () {
		return this.bgmPlayer.stayMuteFlag;
	  },
	  checkSFX: function () {
		return this.sfxPlayer.stayMuteFlag;
	  },
	  muteSFX: function (b) {
		this.sfxPlayer && this.sfxPlayer.mute(b);
	  },
	  muteBGM: function (b) {
		this.bgmPlayer && this.bgmPlayer.mute(b);
	  },
	  unmuteSFX: function (b) {
		this.sfxPlayer && this.sfxPlayer.unmute(b);
	  },
	  unmuteBGM: function (b) {
		this.bgmPlayer && this.bgmPlayer.unmute(b);
	  },
	  muteAll: function (b) {
		this.muteSFX(b);
		this.muteBGM(b);
	  },
	  unmuteAll: function (b) {
		this.unmuteSFX(b);
		this.unmuteBGM(b);
	  },
	  forceMuteAll: function () {
		this.focusBlurMute || this.muteAll(!1);
		this.focusBlurMute = !0;
	  },
	  forceUnMuteAll: function () {
		this.focusBlurMute && (this.unmuteAll(!1), this.focusBlurMute = !1);
	  },
	  initWindowHandler: function () {
		"true" === ig.domHandler.getQueryVariable("webview") ? ($(window).focus(function () {
		  ig.soundHandler && ig.soundHandler.forceUnMuteAll();
		}), $(window).blur(function () {
		  ig.soundHandler && ig.soundHandler.forceMuteAll();
		})) : (window.onfocus = function () {
		  ig.soundHandler && ig.soundHandler.forceUnMuteAll();
		}, window.onblur = function () {
		  ig.soundHandler && ig.soundHandler.forceMuteAll();
		});
	  },
	  initPowerButtonFix: function () {
		var b = this.getHiddenProp();
		b && (b = b.replace(/[H|h]idden/, "") + "visibilitychange", document.addEventListener(b, this.visChange));
		window.addEventListener("pagehide", function () {
		  ig.soundHandler && ig.soundHandler.forceMuteAll();
		}, !1);
		window.addEventListener("pageshow", function () {
		  ig.soundHandler && ig.soundHandler.forceUnMuteAll();
		}, !1);
	  },
	  getHiddenProp: function () {
		var b = ["webkit", "moz", "ms", "o"];
		if ("hidden" in document) return "hidden";
		for (var c = 0; c < b.length; c++) if (b[c] + "Hidden" in document) return b[c] + "Hidden";
		return null;
	  },
	  isHidden: function () {
		var b = this.getHiddenProp();
		return !b ? !1 : document[b];
	  },
	  visChange: function () {
		ig.soundHandler.isHidden() ? ig.soundHandler && ig.soundHandler.forceMuteAll() : ig.soundHandler && ig.soundHandler.forceUnMuteAll();
	  },
	  saveVolume: function () {
		this.sfxPlayer && ig.game.io.storageSet("soundVolume", this.sfxPlayer.getVolume());
		this.bgmPlayer && ig.game.io.storageSet("musicVolume", this.bgmPlayer.getVolume());
	  },
	  forceLoopBGM: function () {
		var b;
		if (!this.focusBlurMute && this.bgmPlayer.bgmPlaying && this.bgmPlayer) {
		  var c = this.bgmPlayer.jukeboxPlayer;
		  if (c) {
			null != window.mozInnerScreenX && /firefox/.test(navigator.userAgent.toLowerCase());
			b = Boolean(window.chrome);
			!window.chrome && /safari/.test(navigator.userAgent.toLowerCase());
			var d = 0.1;
			ig.ua.mobile && (d = 0.115, ig.ua.android && (d = 0.45, b && (d = 0.3)));
			c.settings.spritemap.music && (b = c.settings.spritemap.music.end - d, c.getCurrentTime() >= b && (b = c.settings.spritemap.music.start, ig.ua.android ? this.forcelooped || (c.play(b, !0), this.forcelooped = !0, setTimeout(function () {
			  ig.soundHandler.forcelooped = !1;
			}, d)) : c.setCurrentTime(b)));
		  } else "ImpactMusicPlayer" == this.bgmPlayer.tagName && (null != window.mozInnerScreenX && /firefox/.test(navigator.userAgent.toLowerCase()), b = Boolean(window.chrome), !window.chrome && /safari/.test(navigator.userAgent.toLowerCase()), d = 0.1, ig.ua.mobile && (d = 0.115, ig.ua.android && (d = 0.45, b && (d = 0.3))), c = 0, "mp3" == ig.soundManager.format.ext && (c = 0.05), ig.music.currentTrack && (b = ig.music.currentTrack.duration - d, ig.music.currentTrack.currentTime >= b && (ig.ua.android ? this.forcelooped || (ig.music.currentTrack.pause(), ig.music.currentTrack.currentTime = c, ig.music.currentTrack.play(), this.forcelooped = !0, setTimeout(function () {
			ig.soundHandler.forcelooped = !1;
		  }, d)) : ig.music.currentTrack.currentTime = c)));
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.storage").defines(function () {
	ig.Storage = ig.Class.extend({
	  staticInstantiate: function () {
		return !ig.Storage.instance ? null : ig.Storage.instance;
	  },
	  init: function () {
		ig.Storage.instance = this;
	  },
	  isCapable: function () {
		return "undefined" !== typeof window.localStorage;
	  },
	  isSet: function (b) {
		return null !== this.get(b);
	  },
	  initUnset: function (b, c) {
		null === this.get(b) && this.set(b, c);
	  },
	  get: function (b) {
		if (!this.isCapable()) return null;
		try {
		  return JSON.parse(localStorage.getItem(b));
		} catch (c) {
		  return window.localStorage.getItem(b);
		}
	  },
	  getInt: function (b) {
		return ~~this.get(b);
	  },
	  getFloat: function (b) {
		return parseFloat(this.get(b));
	  },
	  getBool: function (b) {
		return !!this.get(b);
	  },
	  key: function (b) {
		return this.isCapable() ? window.localStorage.key(b) : null;
	  },
	  set: function (b, c) {
		if (!this.isCapable()) return null;
		try {
		  window.localStorage.setItem(b, JSON.stringify(c));
		} catch (d) {
		  console.log(d);
		}
	  },
	  setHighest: function (b, c) {
		c > this.getFloat(b) && this.set(b, c);
	  },
	  remove: function (b) {
		if (!this.isCapable()) return null;
		window.localStorage.removeItem(b);
	  },
	  clear: function () {
		if (!this.isCapable()) return null;
		window.localStorage.clear();
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.mouse").defines(function () {
	Mouse = ig.Class.extend({
	  bindings: {
		click: [ig.KEY.MOUSE1]
	  },
	  init: function () {
		ig.input.initMouse();
		for (var b in this.bindings) {
		  this[b] = b;
		  for (var c = 0; c < this.bindings[b].length; c++) ig.input.bind(this.bindings[b][c], b);
		}
	  },
	  getPos: function () {
		if (ig.ua.mobile) {
		  var b = ig.input.mouse.x / ig.sizeHandler.sizeRatio.x,
			c = ig.input.mouse.y / ig.sizeHandler.sizeRatio.y;
		  return new Vector2(b / ig.sizeHandler.scaleRatioMultiplier.x, c / ig.sizeHandler.scaleRatioMultiplier.y);
		}
		b = ig.input.mouse.x / ig.sizeHandler.sizeRatio.x;
		c = ig.input.mouse.y / ig.sizeHandler.sizeRatio.y;
		return new Vector2(b, c);
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.keyboard").defines(function () {
	Keyboard = ig.Class.extend({
	  bindings: {
		jump: [ig.KEY.W, ig.KEY.UP_ARROW],
		moveright: [ig.KEY.D, ig.KEY.RIGHT_ARROW],
		moveleft: [ig.KEY.A, ig.KEY.LEFT_ARROW],
		shoot: [ig.KEY.S, ig.KEY.DOWN_ARROW, ig.KEY.SPACE]
	  },
	  init: function () {
		for (var b in this.bindings) {
		  this[b] = b;
		  for (var c = 0; c < this.bindings[b].length; c++) ig.input.bind(this.bindings[b][c], b);
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.gamepad-input").defines(function () {
	ig.PADKEY = {
	  BUTTON_0: 0,
	  PADBUTTON_1: 1,
	  BUTTON_2: 2,
	  BUTTON_3: 3,
	  BUTTON_LEFT_BUMPER: 4,
	  BUTTON_RIGHT_BUMPER: 5,
	  BUTTON_LEFT_TRIGGER: 6,
	  BUTTON_RIGHT_TRIGGER: 7,
	  BUTTON_LEFT_JOYSTICK: 10,
	  BUTTON_RIGHT_JOYSTICK: 11,
	  BUTTON_DPAD_UP: 12,
	  BUTTON_DPAD_DOWN: 13,
	  BUTTON_DPAD_LEFT: 14,
	  BUTTON_DPAD_RIGHT: 15,
	  BUTTON_MENU: 16,
	  AXIS_LEFT_JOYSTICK_X: 0,
	  AXIS_LEFT_JOYSTICK_Y: 1,
	  AXIS_RIGHT_JOYSTICK_X: 2,
	  AXIS_RIGHT_JOYSTICK_Y: 3
	};
	ig.GamepadInput = ig.Class.extend({
	  isInit: !1,
	  isSupported: !1,
	  list: [],
	  bindings: {},
	  states: {},
	  presses: {},
	  releases: {},
	  downLocks: {},
	  upLocks: {},
	  leftStick: {
		x: 0,
		y: 0
	  },
	  rightStick: {
		x: 0,
		y: 0
	  },
	  start: function () {
		if (!this.isInit) {
		  this.isInit = !0;
		  var b = navigator.getGamepads || navigator.webkitGetGamepads;
		  b && (!navigator.getGamepads && navigator.webkitGetGamepads && (navigator.getGamepads = navigator.webkitGetGamepads), this.list = navigator.getGamepads());
		  this.isSupported = b;
		}
	  },
	  isAvailable: function () {
		return this.isInit && this.isSupported;
	  },
	  buttonPressed: function (b) {
		return "object" == typeof b ? b.pressed : 1 == b;
	  },
	  buttonDown: function (b) {
		if (b = this.bindings[b]) this.states[b] = !0, this.downLocks[b] || (this.presses[b] = !0, this.downLocks[b] = !0);
	  },
	  buttonUp: function (b) {
		if ((b = this.bindings[b]) && this.downLocks[b] && !this.upLocks[b]) this.states[b] = !1, this.releases[b] = !0, this.upLocks[b] = !0;
	  },
	  clearPressed: function () {
		for (var b in this.releases) this.states[b] = !1, this.downLocks[b] = !1;
		this.releases = {};
		this.presses = {};
		this.upLocks = {};
	  },
	  bind: function (b, c) {
		this.bindings[b] = c;
	  },
	  unbind: function (b) {
		this.releases[this.bindings[b]] = !0;
		this.bindings[b] = null;
	  },
	  unbindAll: function () {
		this.bindings = {};
		this.states = {};
		this.presses = {};
		this.releases = {};
		this.downLocks = {};
		this.upLocks = {};
	  },
	  state: function (b) {
		return this.states[b];
	  },
	  pressed: function (b) {
		return this.presses[b];
	  },
	  released: function (b) {
		return this.releases[b];
	  },
	  clamp: function (b, c, d) {
		return b < c ? c : b > d ? d : b;
	  },
	  pollGamepads: function () {
		if (this.isSupported) {
		  this.leftStick.x = 0;
		  this.leftStick.y = 0;
		  this.rightStick.x = 0;
		  this.rightStick.y = 0;
		  this.list = navigator.getGamepads();
		  for (var b in this.bindings) {
			for (var c = !1, d = 0; d < this.list.length; d++) {
			  var e = this.list[d];
			  if (e && e.buttons && this.buttonPressed(e.buttons[b])) {
				c = !0;
				break;
			  }
			}
			c ? this.buttonDown(b) : this.buttonUp(b);
		  }
		  for (d = 0; d < this.list.length; d++) if ((e = this.list[d]) && e.axes) {
			b = e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
			var c = e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],
			  f = e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],
			  e = e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
			this.leftStick.x += isNaN(b) ? 0 : b;
			this.leftStick.y += isNaN(c) ? 0 : c;
			this.rightStick.x += isNaN(f) ? 0 : f;
			this.rightStick.y += isNaN(e) ? 0 : e;
		  }
		  0 < this.list.length && (this.leftStick.x = this.clamp(this.leftStick.x, -1, 1), this.leftStick.y = this.clamp(this.leftStick.y, -1, 1), this.rightStick.x = this.clamp(this.rightStick.x, -1, 1), this.rightStick.y = this.clamp(this.rightStick.y, -1, 1));
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.gamepad").requires("plugins.io.gamepad-input").defines(function () {
	Gamepad = ig.Class.extend({
	  bindings: {
		padJump: [ig.PADKEY.BUTTON_0]
	  },
	  init: function () {
		ig.gamepadInput.start();
		for (var b in this.bindings) for (var c = 0; c < this.bindings[b].length; c++) ig.gamepadInput.bind(this.bindings[b][c], b);
	  },
	  press: function () {},
	  held: function () {},
	  release: function () {}
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.multitouch").defines(function () {
	Multitouch = ig.Class.extend({
	  init: function () {
		ig.multitouchInput.start();
	  },
	  getTouchesPos: function () {
		if (ig.ua.mobile) {
		  if (0 < ig.multitouchInput.touches.length) {
			for (var b = [], c = 0; c < ig.multitouchInput.touches.length; c++) {
			  var d = ig.multitouchInput.touches[c];
			  b.push({
				x: d.x,
				y: d.y
			  });
			}
			return b;
		  }
		  return null;
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.multitouch-input").defines(function () {
	ig.MultitouchInput = ig.Class.extend({
	  isStart: !1,
	  touches: [],
	  multitouchCapable: !1,
	  lastEventUp: null,
	  start: function () {
		this.isStart || (this.isStart = !0, navigator.maxTouchPoints && 1 < navigator.maxTouchPoints && (this.multitouchCapable = !0), ig.ua.touchDevice && (window.navigator.msPointerEnabled && (ig.system.canvas.addEventListener("MSPointerDown", this.touchdown.bind(this), !1), ig.system.canvas.addEventListener("MSPointerUp", this.touchup.bind(this), !1), ig.system.canvas.addEventListener("MSPointerMove", this.touchmove.bind(this), !1), ig.system.canvas.style.msContentZooming = "none", ig.system.canvas.style.msTouchAction = "none"), ig.system.canvas.addEventListener("touchstart", this.touchdown.bind(this), !1), ig.system.canvas.addEventListener("touchend", this.touchup.bind(this), !1), ig.system.canvas.addEventListener("touchmove", this.touchmove.bind(this), !1)));
	  },
	  touchmove: function (b) {
		if (ig.ua.touchDevice) {
		  var c = parseInt(ig.system.canvas.offsetWidth) || ig.system.realWidth,
			d = parseInt(ig.system.canvas.offsetHeight) || ig.system.realHeight,
			c = ig.system.scale * (c / ig.system.realWidth),
			d = ig.system.scale * (d / ig.system.realHeight);
		  if (b.touches) {
			for (; 0 < this.touches.length;) this.touches.pop();
			!this.multitouchCapable && 1 < b.touches.length && (this.multitouchCapable = !0);
			var e = {
			  left: 0,
			  top: 0
			};
			ig.system.canvas.getBoundingClientRect && (e = ig.system.canvas.getBoundingClientRect());
			for (var f = 0; f < b.touches.length; f++) {
			  var j = b.touches[f];
			  j && this.touches.push({
				x: (j.clientX - e.left) / c,
				y: (j.clientY - e.top) / d
			  });
			}
		  } else this.windowMove(b);
		}
	  },
	  touchdown: function (b) {
		var c = parseInt(ig.system.canvas.offsetWidth) || ig.system.realWidth,
		  d = parseInt(ig.system.canvas.offsetHeight) || ig.system.realHeight,
		  c = ig.system.scale * (c / ig.system.realWidth),
		  d = ig.system.scale * (d / ig.system.realHeight);
		if (window.navigator.msPointerEnabled) this.windowKeyDown(b);else if (ig.ua.touchDevice && b.touches) {
		  for (; 0 < this.touches.length;) this.touches.pop();
		  !this.multitouchCapable && 1 < b.touches.length && (this.multitouchCapable = !0);
		  var e = {
			left: 0,
			top: 0
		  };
		  ig.system.canvas.getBoundingClientRect && (e = ig.system.canvas.getBoundingClientRect());
		  for (var f = 0; f < b.touches.length; f++) {
			var j = b.touches[f];
			j && this.touches.push({
			  x: (j.clientX - e.left) / c,
			  y: (j.clientY - e.top) / d
			});
		  }
		}
	  },
	  touchup: function (b) {
		var c = parseInt(ig.system.canvas.offsetWidth) || ig.system.realWidth;
		parseInt(ig.system.canvas.offsetHeight);
		c = ig.system.scale * (c / ig.system.realWidth);
		if (window.navigator.msPointerEnabled) this.windowKeyUp(b);else {
		  this.lastEventUp = b;
		  var d = {
			left: 0,
			top: 0
		  };
		  ig.system.canvas.getBoundingClientRect && (d = ig.system.canvas.getBoundingClientRect());
		  if (ig.ua.touchDevice) {
			b = (b.changedTouches[0].clientX - d.left) / c;
			for (c = 0; c < this.touches.length; c++) this.touches[c].x >= b - 40 && this.touches[c].x <= b + 40 && this.touches.splice(c, 1);
		  }
		}
	  },
	  windowKeyDown: function (b) {
		var c = parseInt(ig.system.canvas.offsetWidth) || ig.system.realWidth,
		  d = parseInt(ig.system.canvas.offsetHeight) || ig.system.realHeight,
		  c = ig.system.scale * (c / ig.system.realWidth),
		  d = ig.system.scale * (d / ig.system.realHeight);
		if (window.navigator.msPointerEnabled) {
		  var e = {
			left: 0,
			top: 0
		  };
		  ig.system.canvas.getBoundingClientRect && (e = ig.system.canvas.getBoundingClientRect());
		  b = b.changedTouches ? b.changedTouches : [b];
		  for (var f = 0; f < b.length; ++f) {
			for (var j = b[f], n = "undefined" != typeof j.identifier ? j.identifier : "undefined" != typeof j.pointerId ? j.pointerId : 1, m = (j.clientX - e.left) / c, j = (j.clientY - e.top) / d, g = 0; g < this.touches.length; ++g) this.touches[g].identifier == n && this.touches.splice(g, 1);
			this.touches.push({
			  x: m,
			  y: j,
			  identifier: n
			});
		  }
		  for (c = 0; c < this.touches.length; c++);
		}
	  },
	  windowKeyUp: function (b) {
		b = "undefined" != typeof b.identifier ? b.identifier : "undefined" != typeof b.pointerId ? b.pointerId : 1;
		for (var c = 0; c < this.touches.length; ++c) this.touches[c].identifier == b && this.touches.splice(c, 1);
		for (; 0 < this.touches.length;) this.touches.pop();
	  },
	  windowMove: function (b) {
		var c = parseInt(ig.system.canvas.offsetWidth) || ig.system.realWidth,
		  d = parseInt(ig.system.canvas.offsetHeight) || ig.system.realHeight,
		  c = ig.system.scale * (c / ig.system.realWidth),
		  d = ig.system.scale * (d / ig.system.realHeight),
		  e = {
			left: 0,
			top: 0
		  };
		ig.system.canvas.getBoundingClientRect && (e = ig.system.canvas.getBoundingClientRect());
		if (window.navigator.msPointerEnabled) for (var f = "undefined" != typeof b.identifier ? b.identifier : "undefined" != typeof b.pointerId ? b.pointerId : 1, j = 0; j < this.touches.length; ++j) if (this.touches[j].identifier == f) {
		  var n = (b.clientY - e.top) / d;
		  this.touches[j].x = (b.clientX - e.left) / c;
		  this.touches[j].y = n;
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.fake-storage").requires("impact.game").defines(function () {
	ig.FakeStorage = ig.Class.extend({
	  tempData: {},
	  init: function () {
		ig.FakeStorage.instance = this;
	  },
	  initUnset: function (b, c) {
		null === this.get(b) && this.set(b, c);
	  },
	  set: function (b, c) {
		this.tempData[b] = JSON.stringify(c);
	  },
	  setHighest: function (b, c) {
		c > this.getFloat(b) && this.set(b, c);
	  },
	  get: function (b) {
		return "undefined" == typeof this.tempData[b] ? null : JSON.parse(this.tempData[b]);
	  },
	  getInt: function (b) {
		return ~~this.get(b);
	  },
	  getFloat: function (b) {
		return parseFloat(this.get(b));
	  },
	  getBool: function (b) {
		return !!this.get(b);
	  },
	  isSet: function (b) {
		return null !== this.get(b);
	  },
	  remove: function (b) {
		delete this.tempData[b];
	  },
	  clear: function () {
		this.tempData = {};
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.io-manager").requires("plugins.io.storage", "plugins.io.mouse", "plugins.io.keyboard", "plugins.io.gamepad", "plugins.io.multitouch", "plugins.io.multitouch-input", "plugins.io.gamepad-input", "plugins.io.fake-storage").defines(function () {
	IoManager = ig.Class.extend({
	  storage: null,
	  localStorageSupport: !1,
	  mouse: null,
	  keyboard: null,
	  multitouch: null,
	  gamepad: null,
	  init: function () {
		ig.multitouchInput = new ig.MultitouchInput();
		ig.gamepadInput = new ig.GamepadInput();
		this.unbindAll();
		this.initStorage();
		this.initMouse();
		this.initKeyboard();
	  },
	  unbindAll: function () {
		ig.input.unbindAll();
		ig.gamepadInput.unbindAll();
	  },
	  initStorage: function () {
		try {
		  window.localStorage.setItem("test", "test"), this.storage = new ig.Storage();
		} catch (b) {
		  console.log("using fake storage"), this.storage = new ig.FakeStorage();
		} finally {
		  window.localStorage.removeItem("test");
		}
	  },
	  initMouse: function () {
		this.mouse = new Mouse();
	  },
	  initKeyboard: function () {
		this.keyboard = new Keyboard();
	  },
	  initMultitouch: function () {
		this.multitouch = new Multitouch();
	  },
	  initGamepad: function () {
		this.gamepad = new Gamepad();
	  },
	  press: function (b) {
		return ig.input.pressed(b) || this.gamepad && this.gamepad.press(b) ? !0 : !1;
	  },
	  held: function (b) {
		return ig.input.state(b) || this.gamepad && this.gamepad.state(b) ? !0 : !1;
	  },
	  release: function (b) {
		return ig.input.released(b) || this.gamepad && this.gamepad.released(b) ? !0 : !1;
	  },
	  getClickPos: function () {
		return this.mouse.getPos();
	  },
	  getTouchesPos: function () {
		return this.multitouch.getTouchesPos();
	  },
	  checkOverlap: function (b, c, d, e, f) {
		return b.x > c + e || b.x < c || b.y > d + f || b.y < d ? !1 : !0;
	  },
	  _supportsLocalStorage: function () {
		try {
		  return localStorage.setItem("test", "test"), localStorage.removeItem("test"), this.localStorageSupport = "localStorage" in window && null !== window.localStorage;
		} catch (b) {
		  return this.localStorageSupport;
		}
	  },
	  storageIsSet: function (b) {
		return !this.localStorageSupport ? null : this.storage.isSet(b);
	  },
	  storageGet: function (b) {
		return !this.localStorageSupport ? null : this.storage.get(b);
	  },
	  storageSet: function (b, c) {
		if (!this.localStorageSupport) return null;
		this.storage.set(b, c);
	  },
	  assert: function (b, c, d) {
		if (c !== d) throw "actualValue:" + c + " not equal to testValue:" + d + " at " + b;
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.io.storage-manager").requires("impact.game", "plugins.io.io-manager").defines(function () {
	ig.Game.prototype.name = "MJS-Game";
	ig.Game.prototype.version = "1.0";
	ig.Game.prototype.sessionData = {};
	ig.Game.prototype.initData = function () {
	  return this.sessionData = {
		sound: 0.5,
		music: 0.5,
		level: 1,
		score: 0
	  };
	};
	ig.Game.prototype.setupStorageManager = function () {
	  "undefined" === typeof this.name ? console.error("Cannot found Game Name, Storage Manager Cancelled.") : "undefined" === typeof this.version ? console.error("Cannot found Game Version, Storage Manager Cancelled.") : (this.io || (this.io = new IoManager(), console.log("IO Manager doesn't existed. Initialize...")), console.log("Plug in Storage Manager"), this.storage = this.io.storage, this.storageName = this.name + "-v" + this.version, this.loadAll());
	};
	ig.Game.prototype.loadAll = function () {
	  var b = this.storage.get(this.storageName);
	  if (null === b || "undefined" === typeof b) b = this.initData();
	  this.sessionData = b;
	  this.storage.set(this.storageName, b);
	};
	ig.Game.prototype.saveAll = function () {
	  var b = this.storage.get(this.storageName),
		b = this.sessionData;
	  this.storage.set(this.storageName, b);
	};
	ig.Game.prototype.load = function (b) {
	  var c = this.storage.get(this.storageName);
	  this.sessionData[b] = c[b];
	  return c[b];
	};
	ig.Game.prototype.save = function (b, c) {
	  var d = this.storage.get(this.storageName);
	  d[b] = c;
	  this.sessionData[b] = c;
	  this.storage.set(this.storageName, d);
	};
  });
  ig.baked = !0;
  ig.module("plugins.splash-loader").requires("impact.loader", "impact.animation").defines(function () {
	ig.SplashLoader = ig.Loader.extend({
	  desktopCoverDIVID: "play-desktop",
	  preloadFonts: ["boo", "sqb"],
	  resources: [new ig.Image("media/graphics/splash/background.png"), new ig.Image("media/graphics/splash/progress-bar.png"), new ig.Image("media/graphics/splash/progress-bar-fill.png"), new ig.Image("media/graphics/game/background.png"), new ig.Image("media/graphics/game/beam-concrete.png"), new ig.Image("media/graphics/game/bomb.png"), new ig.Image("media/graphics/game/button-icon-fullscreen-exit.png"), new ig.Image("media/graphics/game/button-icon-fullscreen.png"), new ig.Image("media/graphics/game/button-icon-home.png"), new ig.Image("media/graphics/game/button-icon-more-games.png"), new ig.Image("media/graphics/game/button-icon-next.png"), new ig.Image("media/graphics/game/button-icon-pause-small.png"), new ig.Image("media/graphics/game/button-icon-play-small.png"), new ig.Image("media/graphics/game/button-icon-play.png"), new ig.Image("media/graphics/game/button-icon-previous.png"), new ig.Image("media/graphics/game/button-icon-retry-small.png"), new ig.Image("media/graphics/game/button-icon-settings-small.png"), new ig.Image("media/graphics/game/button-icon-settings.png"), new ig.Image("media/graphics/game/button-icon-speedup-small.png"), new ig.Image("media/graphics/game/button-level-select-clicked.png"), new ig.Image("media/graphics/game/button-level-select.png"), new ig.Image("media/graphics/game/button-no.png"), new ig.Image("media/graphics/game/button-retry.png"), new ig.Image("media/graphics/game/button-start.png"), new ig.Image("media/graphics/game/button-yes.png"), new ig.Image("media/graphics/game/icon-music.png"), new ig.Image("media/graphics/game/icon-sound.png"), new ig.Image("media/graphics/game/land-left.png"), new ig.Image("media/graphics/game/land-right.png"), new ig.Image("media/graphics/game/pointer-bomb.png"), new ig.Image("media/graphics/game/pointer-circle-sprite.png"), new ig.Image("media/graphics/game/pointer-hand-point.png"), new ig.Image("media/graphics/game/pointer-hand-take.png"), new ig.Image("media/graphics/game/popup-window.png"), new ig.Image("media/graphics/game/rope-box.png"), new ig.Image("media/graphics/game/slider-empty.png"), new ig.Image("media/graphics/game/slider-fill.png"), new ig.Image("media/graphics/game/slider-knob.png"), new ig.Image("media/graphics/game/sprite-bomb-explosion.png"), new ig.Image("media/graphics/game/sprite-bomb-signal.png"), new ig.Image("media/graphics/game/sprite-enemy-car-part-1.png"), new ig.Image("media/graphics/game/sprite-enemy-car-part-2.png"), new ig.Image("media/graphics/game/sprite-enemy-car.png"), new ig.Image("media/graphics/game/sprite-enemy-soldier-run.png"), new ig.Image("media/graphics/game/sprite-enemy-soldier-walk.png"), new ig.Image("media/graphics/game/sprite-enemy-tank-part-1.png"), new ig.Image("media/graphics/game/sprite-enemy-tank-part-2.png"), new ig.Image("media/graphics/game/sprite-enemy-tank-part-3.png"), new ig.Image("media/graphics/game/sprite-enemy-tank.png"), new ig.Image("media/graphics/game/star-empty.png"), new ig.Image("media/graphics/game/star-filled.png"), new ig.Image("media/graphics/game/star-little-empty.png"), new ig.Image("media/graphics/game/star-little-filled.png"), new ig.Image("media/graphics/game/title.png"), new ig.Image("media/graphics/opening/kitty.png"), new ig.Image("media/graphics/opening/kittytitle.png"), new ig.Image("media/graphics/opening/m_icon.png"), new ig.Image("media/graphics/opening/shield.png"), new ig.Image("media/graphics/opening/title.png")],
	  background: new ig.Image("media/graphics/splash/background.png"),
	  barProgress: new ig.Image("media/graphics/splash/progress-bar.png"),
	  barFill: new ig.Image("media/graphics/splash/progress-bar-fill.png"),
	  font: "boo",
	  fontSize: 72,
	  strokeSize: 18,
	  loadingTextPos: {
		x: 0,
		y: 0
	  },
	  POSITION: {
		BACKGROUND: {
		  x: 0,
		  y: 0
		},
		BAR: {
		  x: 230,
		  y: 224
		},
		FILL: {
		  x: 254,
		  y: 246
		}
	  },
	  init: function (b, c) {
		this.parent(b, c);
		this.context = ig.system.context;
		this.loadFonts();
		this.loadingTextPos.x = ig.system.width / 2;
		this.loadingTextPos.y = 0.3 * ig.system.height;
		ig.apiHandler.run("MJSPreroll");
	  },
	  end: function () {
		this.parent();
		this._drawStatus = 1;
		this.draw();
		if (ig.ua.mobile) {
		  var b = ig.domHandler.getElementById("#play");
		  ig.domHandler.show(b);
		  ig.system.setGame(MyGame);
		} else this.tapToStartDiv();
	  },
	  tapToStartDiv: function (b) {
		this.desktopCoverDIV = document.createElement("div");
		this.desktopCoverDIV.id = this.desktopCoverDIVID;
		this.desktopCoverDIV.setAttribute("class", "play");
		this.desktopCoverDIV.setAttribute("style", "position: absolute; display: block; z-index: 999999; background-color: rgba(23, 32, 53, 0.7); visibility: visible; font-size: 10vmin; text-align: center; vertical-align: middle; -webkit-touch-callout: none; -webkit-user-select: none; -khtml-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none;");
		this.desktopCoverDIV.innerHTML = "<div style='color:white;background-color: rgba(255, 255, 255, 0.3); border: 2px solid #fff; font-size:20px; border-radius: 5px; position: relative; float: left; top: 50%; left: 50%; transform: translate(-50%, -50%);'><div style='padding:20px 50px; font-family: Arial;'>" + _STRINGS.Splash.TapToStart + "</div></div>";
		(document.getElementById("play").parentNode || document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
		try {
		  "undefined" !== typeof ig.sizeHandler ? "undefined" !== typeof ig.sizeHandler.coreDivsToResize && (ig.sizeHandler.coreDivsToResize.push("#" + this.desktopCoverDIVID), "function" === typeof ig.sizeHandler.reorient && ig.sizeHandler.reorient()) : "undefined" !== typeof coreDivsToResize && (coreDivsToResize.push(this.desktopCoverDIVID), "function" === typeof sizeHandler && sizeHandler());
		} catch (c) {
		  console.log(c);
		}
		this.desktopCoverDIV.addEventListener("click", function () {
		  try {
			"undefined" !== typeof ig.soundHandler ? ("undefined" !== typeof ig.soundHandler.bgmPlayer ? "undefined" !== typeof ig.soundHandler.bgmPlayer.webaudio && "undefined" !== typeof ig.soundHandler.bgmPlayer.webaudio.context && ig.soundHandler.bgmPlayer.webaudio.context.resume() : (ig.soundHandler = null, ig.soundHandler = "undefined" !== typeof ig.soundList ? new ig.SoundHandler(ig.soundList) : new ig.SoundHandler()), "undefined" !== typeof ig.soundHandler.sfxPlayer ? "function" === typeof ig.soundHandler.sfxPlayer.play && ig.soundHandler.sfxPlayer.play("staticSound") : "undefined" !== typeof ig.soundHandler.staticSound ? "function" === typeof ig.soundHandler.staticSound.play && ig.soundHandler.staticSound.play() : "function" === typeof ig.soundHandler.playSound && ig.soundHandler.playSound("staticSound")) : "undefined" !== typeof Howl ? (ig.global.staticSound = new Howl({
			  src: ["media/audio/play/static.ogg", "media/audio/play/static.mp3"]
			}), ig.global.staticSound.play()) : "undefined" !== typeof createjs && "undefined" !== typeof createjs.Sound && "function" === typeof createjs.Sound.play && createjs.Sound.play("opening");
		  } catch (c) {
			console.log(c);
		  }
		  this.setAttribute("style", "visibility: hidden;");
		  "function" === typeof b && b();
		  ig.system.setGame(MyGame);
		});
	  },
	  setupCustomAnimation: function () {
		this.animHeight = this.customAnim.height;
		this.animWidth = this.customAnim.width;
		this.customAnim = new ig.Animation(this.customAnim, 0.025, [0, 1, 2, 3, 4, 5, 6, 7]);
	  },
	  animate: function () {
		ig.Timer.step();
		this.customAnim.update();
	  },
	  loadFonts: function () {
		for (var b = 0; b < this.preloadFonts.length; b++) {
		  var c = this.preloadFonts[b];
		  this.context.save();
		  this.context.font = "30px " + c;
		  this.context.fillText(_STRINGS.Splash.Loading, 2 * ig.system.width, 2 * ig.system.height);
		  this.context.restore();
		}
	  },
	  draw: function () {
		this._drawStatus += (this.status - this._drawStatus) / 5;
		this.context.clearRect(0, 0, ig.system.width, ig.system.height);
		this.context.drawImage(this.background.data, this.POSITION.BACKGROUND.x, this.POSITION.BACKGROUND.y);
		this.drawText();
		this.context.drawImage(this.barProgress.data, this.POSITION.BAR.x, this.POSITION.BAR.y);
		var b = this.barFill.width * this._drawStatus,
		  c = this.barFill.height;
		0 < b && this.context.drawImage(this.barFill.data, 0, 0, b, c, this.POSITION.FILL.x, this.POSITION.FILL.y, b, c);
	  },
	  drawText: function () {
		this.context.save();
		this.context.textAlign = "center";
		this.context.textBaseline = "middle";
		this.context.font = this.fontSize + "px " + this.font;
		this.context.strokeStyle = "#333b15";
		this.context.lineWidth = this.strokeSize;
		this.context.lineJoin = "round";
		this.context.lineCap = "round";
		this.context.strokeText(_STRINGS.Splash.Loading, this.loadingTextPos.x, this.loadingTextPos.y);
		this.context.fillStyle = "#c3493c";
		this.context.fillText(_STRINGS.Splash.Loading, this.loadingTextPos.x, this.loadingTextPos.y + 3);
		this.context.fillStyle = "#d6dbf0";
		this.context.fillText(_STRINGS.Splash.Loading, this.loadingTextPos.x, this.loadingTextPos.y);
		this.context.fillStyle = "#FFFFFF";
		this.context.fillText(_STRINGS.Splash.Loading, this.loadingTextPos.x, this.loadingTextPos.y - 3);
		this.context.restore();
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.tween").requires("impact.entity").defines(function () {
	Array.prototype.indexOf || (Array.prototype.indexOf = function (b) {
	  for (var c = 0; c < this.length; ++c) if (this[c] === b) return c;
	  return -1;
	});
	ig.Entity.prototype.tweens = [];
	ig.Entity.prototype._preTweenUpdate = ig.Entity.prototype.update;
	ig.Entity.prototype.update = function () {
	  this._preTweenUpdate();
	  if (0 < this.tweens.length) {
		for (var b = [], c = 0; c < this.tweens.length; c++) this.tweens[c].update(), this.tweens[c].complete || b.push(this.tweens[c]);
		this.tweens = b;
	  }
	};
	ig.Entity.prototype.tween = function (b, c, d) {
	  b = new ig.Tween(this, b, c, d);
	  this.tweens.push(b);
	  return b;
	};
	ig.Entity.prototype.pauseTweens = function () {
	  for (var b = 0; b < this.tweens.length; b++) this.tweens[b].pause();
	};
	ig.Entity.prototype.resumeTweens = function () {
	  for (var b = 0; b < this.tweens.length; b++) this.tweens[b].resume();
	};
	ig.Entity.prototype.stopTweens = function (b) {
	  for (var c = 0; c < this.tweens.length; c++) this.tweens[c].stop(b);
	};
	ig.Tween = function (b, c, d, e) {
	  var f = {},
		j = {},
		n = {},
		m = 0,
		g = !1,
		s = !1,
		A = !1;
	  this.duration = d;
	  this.paused = this.complete = !1;
	  this.easing = ig.Tween.Easing.Linear.EaseNone;
	  this.onComplete = !1;
	  this.loop = this.delay = 0;
	  this.loopCount = -1;
	  ig.merge(this, e);
	  this.loopNum = this.loopCount;
	  this.chain = function (b) {
		A = b;
	  };
	  this.initEnd = function (b, c, d) {
		if ("object" !== typeof c[b]) d[b] = c[b];else for (subprop in c[b]) d[b] || (d[b] = {}), this.initEnd(subprop, c[b], d[b]);
	  };
	  this.initStart = function (b, c, d, e) {
		if ("object" !== typeof d[b]) "undefined" !== typeof c[b] && (e[b] = d[b]);else for (subprop in d[b]) e[b] || (e[b] = {}), "undefined" !== typeof c[b] && this.initStart(subprop, c[b], d[b], e[b]);
	  };
	  this.start = function () {
		this.paused = this.complete = !1;
		this.loopNum = this.loopCount;
		m = 0;
		-1 == b.tweens.indexOf(this) && b.tweens.push(this);
		s = !0;
		g = new ig.Timer();
		for (var d in c) this.initEnd(d, c, j);
		for (d in j) this.initStart(d, j, b, f), this.initDelta(d, n, b, j);
	  };
	  this.initDelta = function (b, c, d, e) {
		if ("object" !== typeof e[b]) c[b] = e[b] - d[b];else for (subprop in e[b]) c[b] || (c[b] = {}), this.initDelta(subprop, c[b], d[b], e[b]);
	  };
	  this.propUpdate = function (b, c, d, e, f) {
		if ("object" !== typeof d[b]) c[b] = "undefined" != typeof d[b] ? d[b] + e[b] * f : c[b];else for (subprop in d[b]) this.propUpdate(subprop, c[b], d[b], e[b], f);
	  };
	  this.propSet = function (b, c, d) {
		if ("object" !== typeof c[b]) d[b] = c[b];else for (subprop in c[b]) d[b] || (d[b] = {}), this.propSet(subprop, c[b], d[b]);
	  };
	  this.update = function () {
		if (!s) return !1;
		if (this.delay) {
		  if (g.delta() < this.delay) return;
		  this.delay = 0;
		  g.reset();
		}
		if (this.paused || this.complete) return !1;
		var c = (g.delta() + m) / this.duration,
		  c = 1 < c ? 1 : c,
		  d = this.easing(c);
		for (property in n) this.propUpdate(property, b, f, n, d);
		if (1 <= c) {
		  if (0 == this.loopNum || !this.loop) {
			this.complete = !0;
			if (this.onComplete) this.onComplete();
			A && A.start();
			return !1;
		  }
		  if (this.loop == ig.Tween.Loop.Revert) {
			for (property in f) this.propSet(property, f, b);
			m = 0;
			g.reset();
			-1 != this.loopNum && this.loopNum--;
		  } else if (this.loop == ig.Tween.Loop.Reverse) {
			c = {};
			d = {};
			ig.merge(c, j);
			ig.merge(d, f);
			ig.merge(f, c);
			ig.merge(j, d);
			for (property in j) this.initDelta(property, n, b, j);
			m = 0;
			g.reset();
			-1 != this.loopNum && this.loopNum--;
		  }
		}
	  };
	  this.pause = function () {
		this.paused = !0;
		g && g.delta && (m += g.delta());
	  };
	  this.resume = function () {
		this.paused = !1;
		g && g.reset && g.reset();
	  };
	  this.stop = function (b) {
		b && (this.loop = this.complete = this.paused = !1, m += d, this.update());
		this.complete = !0;
	  };
	};
	ig.Tween.Loop = {
	  Revert: 1,
	  Reverse: 2
	};
	ig.Tween.Easing = {
	  Linear: {},
	  Quadratic: {},
	  Cubic: {},
	  Quartic: {},
	  Quintic: {},
	  Sinusoidal: {},
	  Exponential: {},
	  Circular: {},
	  Elastic: {},
	  Back: {},
	  Bounce: {}
	};
	ig.Tween.Easing.Linear.EaseNone = function (b) {
	  return b;
	};
	ig.Tween.Easing.Quadratic.EaseIn = function (b) {
	  return b * b;
	};
	ig.Tween.Easing.Quadratic.EaseOut = function (b) {
	  return -b * (b - 2);
	};
	ig.Tween.Easing.Quadratic.EaseInOut = function (b) {
	  return 1 > (b *= 2) ? 0.5 * b * b : -0.5 * (--b * (b - 2) - 1);
	};
	ig.Tween.Easing.Cubic.EaseIn = function (b) {
	  return b * b * b;
	};
	ig.Tween.Easing.Cubic.EaseOut = function (b) {
	  return --b * b * b + 1;
	};
	ig.Tween.Easing.Cubic.EaseInOut = function (b) {
	  return 1 > (b *= 2) ? 0.5 * b * b * b : 0.5 * ((b -= 2) * b * b + 2);
	};
	ig.Tween.Easing.Quartic.EaseIn = function (b) {
	  return b * b * b * b;
	};
	ig.Tween.Easing.Quartic.EaseOut = function (b) {
	  return -(--b * b * b * b - 1);
	};
	ig.Tween.Easing.Quartic.EaseInOut = function (b) {
	  return 1 > (b *= 2) ? 0.5 * b * b * b * b : -0.5 * ((b -= 2) * b * b * b - 2);
	};
	ig.Tween.Easing.Quintic.EaseIn = function (b) {
	  return b * b * b * b * b;
	};
	ig.Tween.Easing.Quintic.EaseOut = function (b) {
	  return (b -= 1) * b * b * b * b + 1;
	};
	ig.Tween.Easing.Quintic.EaseInOut = function (b) {
	  return 1 > (b *= 2) ? 0.5 * b * b * b * b * b : 0.5 * ((b -= 2) * b * b * b * b + 2);
	};
	ig.Tween.Easing.Sinusoidal.EaseIn = function (b) {
	  return -Math.cos(b * Math.PI / 2) + 1;
	};
	ig.Tween.Easing.Sinusoidal.EaseOut = function (b) {
	  return Math.sin(b * Math.PI / 2);
	};
	ig.Tween.Easing.Sinusoidal.EaseInOut = function (b) {
	  return -0.5 * (Math.cos(Math.PI * b) - 1);
	};
	ig.Tween.Easing.Exponential.EaseIn = function (b) {
	  return 0 == b ? 0 : Math.pow(2, 10 * (b - 1));
	};
	ig.Tween.Easing.Exponential.EaseOut = function (b) {
	  return 1 == b ? 1 : -Math.pow(2, -10 * b) + 1;
	};
	ig.Tween.Easing.Exponential.EaseInOut = function (b) {
	  return 0 == b ? 0 : 1 == b ? 1 : 1 > (b *= 2) ? 0.5 * Math.pow(2, 10 * (b - 1)) : 0.5 * (-Math.pow(2, -10 * (b - 1)) + 2);
	};
	ig.Tween.Easing.Circular.EaseIn = function (b) {
	  return -(Math.sqrt(1 - b * b) - 1);
	};
	ig.Tween.Easing.Circular.EaseOut = function (b) {
	  return Math.sqrt(1 - --b * b);
	};
	ig.Tween.Easing.Circular.EaseInOut = function (b) {
	  return 1 > (b /= 0.5) ? -0.5 * (Math.sqrt(1 - b * b) - 1) : 0.5 * (Math.sqrt(1 - (b -= 2) * b) + 1);
	};
	ig.Tween.Easing.Elastic.EaseIn = function (b) {
	  var c,
		d = 0.1,
		e = 0.4;
	  if (0 == b) return 0;
	  if (1 == b) return 1;
	  e || (e = 0.3);
	  !d || 1 > d ? (d = 1, c = e / 4) : c = e / (2 * Math.PI) * Math.asin(1 / d);
	  return -(d * Math.pow(2, 10 * (b -= 1)) * Math.sin(2 * (b - c) * Math.PI / e));
	};
	ig.Tween.Easing.Elastic.EaseOut = function (b) {
	  var c,
		d = 0.1,
		e = 0.4;
	  if (0 == b) return 0;
	  if (1 == b) return 1;
	  e || (e = 0.3);
	  !d || 1 > d ? (d = 1, c = e / 4) : c = e / (2 * Math.PI) * Math.asin(1 / d);
	  return d * Math.pow(2, -10 * b) * Math.sin(2 * (b - c) * Math.PI / e) + 1;
	};
	ig.Tween.Easing.Elastic.EaseInOut = function (b) {
	  var c,
		d = 0.1,
		e = 0.4;
	  if (0 == b) return 0;
	  if (1 == b) return 1;
	  e || (e = 0.3);
	  !d || 1 > d ? (d = 1, c = e / 4) : c = e / (2 * Math.PI) * Math.asin(1 / d);
	  return 1 > (b *= 2) ? -0.5 * d * Math.pow(2, 10 * (b -= 1)) * Math.sin(2 * (b - c) * Math.PI / e) : 0.5 * d * Math.pow(2, -10 * (b -= 1)) * Math.sin(2 * (b - c) * Math.PI / e) + 1;
	};
	ig.Tween.Easing.Back.EaseIn = function (b) {
	  return b * b * (2.70158 * b - 1.70158);
	};
	ig.Tween.Easing.Back.EaseOut = function (b) {
	  return (b -= 1) * b * (2.70158 * b + 1.70158) + 1;
	};
	ig.Tween.Easing.Back.EaseInOut = function (b) {
	  return 1 > (b *= 2) ? 0.5 * b * b * (3.5949095 * b - 2.5949095) : 0.5 * ((b -= 2) * b * (3.5949095 * b + 2.5949095) + 2);
	};
	ig.Tween.Easing.Bounce.EaseIn = function (b) {
	  return 1 - ig.Tween.Easing.Bounce.EaseOut(1 - b);
	};
	ig.Tween.Easing.Bounce.EaseOut = function (b) {
	  return (b /= 1) < 1 / 2.75 ? 7.5625 * b * b : b < 2 / 2.75 ? 7.5625 * (b -= 1.5 / 2.75) * b + 0.75 : b < 2.5 / 2.75 ? 7.5625 * (b -= 2.25 / 2.75) * b + 0.9375 : 7.5625 * (b -= 2.625 / 2.75) * b + 0.984375;
	};
	ig.Tween.Easing.Bounce.EaseInOut = function (b) {
	  return 0.5 > b ? 0.5 * ig.Tween.Easing.Bounce.EaseIn(2 * b) : 0.5 * ig.Tween.Easing.Bounce.EaseOut(2 * b - 1) + 0.5;
	};
	ig.Tween.Interpolation = {
	  Linear: function (b, c) {
		var d = b.length - 1,
		  e = d * c,
		  f = Math.floor(e),
		  j = TWEEN.Interpolation.Utils.Linear;
		return 0 > c ? j(b[0], b[1], e) : 1 < c ? j(b[d], b[d - 1], d - e) : j(b[f], b[f + 1 > d ? d : f + 1], e - f);
	  }
	};
  });
  ig.baked = !0;
  ig.module("plugins.url-parameters").defines(function () {
	ig.UrlParameters = ig.Class.extend({
	  init: function () {
		switch (getQueryVariable("iphone")) {
		  case "true":
			ig.ua.iPhone = !0, console.log("iPhone mode");
		}
		var b = getQueryVariable("webview");
		if (b) switch (b) {
		  case "true":
			ig.ua.is_uiwebview = !0, console.log("webview mode");
		}
		if (b = getQueryVariable("debug")) switch (b) {
		  case "true":
			ig.game.showDebugMenu(), console.log("debug mode");
		}
		switch (getQueryVariable("view")) {
		  case "stats":
			ig.game.resetPlayerStats(), ig.game.endGame();
		}
		getQueryVariable("ad");
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.director").requires("impact.impact").defines(function () {
	ig.Director = ig.Class.extend({
	  init: function (b, c) {
		this.game = b;
		this.levels = [];
		this.currentLevel = 0;
		this.append(c);
	  },
	  loadLevel: function (b) {
		for (var c in ig.sizeHandler.dynamicClickableEntityDivs) {
		  var d = ig.domHandler.getElementById("#" + c);
		  ig.domHandler.hide(d);
		}
		this.currentLevel = b;
		this.game.loadLevel(this.levels[b]);
		return !0;
	  },
	  loadLevelWithoutEntities: function (b) {
		this.currentLevel = b;
		this.game.loadLevelWithoutEntities(this.levels[b]);
		return !0;
	  },
	  append: function (b) {
		newLevels = [];
		return "object" === typeof b ? (b.constructor === [].constructor ? newLevels = b : newLevels[0] = b, this.levels = this.levels.concat(newLevels), !0) : !1;
	  },
	  nextLevel: function () {
		return this.currentLevel + 1 < this.levels.length ? this.loadLevel(this.currentLevel + 1) : !1;
	  },
	  previousLevel: function () {
		return 0 <= this.currentLevel - 1 ? this.loadLevel(this.currentLevel - 1) : !1;
	  },
	  jumpTo: function (b) {
		var c = null;
		for (i = 0; i < this.levels.length; i++) this.levels[i] == b && (c = i);
		return 0 <= c ? this.loadLevel(c) : !1;
	  },
	  firstLevel: function () {
		return this.loadLevel(0);
	  },
	  lastLevel: function () {
		return this.loadLevel(this.levels.length - 1);
	  },
	  reloadLevel: function () {
		return this.loadLevel(this.currentLevel);
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.impact-storage").requires("impact.game").defines(function () {
	ig.Storage = ig.Class.extend({
	  staticInstantiate: function () {
		return !ig.Storage.instance ? null : ig.Storage.instance;
	  },
	  init: function () {
		ig.Storage.instance = this;
	  },
	  isCapable: function () {
		return "undefined" !== typeof window.localStorage;
	  },
	  isSet: function (b) {
		return null !== this.get(b);
	  },
	  initUnset: function (b, c) {
		null === this.get(b) && this.set(b, c);
	  },
	  get: function (b) {
		if (!this.isCapable()) return null;
		try {
		  return JSON.parse(localStorage.getItem(b));
		} catch (c) {
		  return window.localStorage.getItem(b);
		}
	  },
	  getInt: function (b) {
		return ~~this.get(b);
	  },
	  getFloat: function (b) {
		return parseFloat(this.get(b));
	  },
	  getBool: function (b) {
		return !!this.get(b);
	  },
	  key: function (b) {
		return this.isCapable() ? window.localStorage.key(b) : null;
	  },
	  set: function (b, c) {
		if (!this.isCapable()) return null;
		try {
		  window.localStorage.setItem(b, JSON.stringify(c));
		} catch (d) {
		  console.log(d);
		}
	  },
	  setHighest: function (b, c) {
		c > this.getFloat(b) && this.set(b, c);
	  },
	  remove: function (b) {
		if (!this.isCapable()) return null;
		window.localStorage.removeItem(b);
	  },
	  clear: function () {
		if (!this.isCapable()) return null;
		window.localStorage.clear();
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.data.color-rgb").defines(function () {
	ColorRGB = function (b, c, d, e) {
	  this.r = b || 0;
	  this.g = c || 0;
	  this.b = d || 0;
	  this.a = e || 0;
	};
	ColorRGB.prototype = {
	  setRandomColor: function () {
		this.r = Math.round(255 * Math.random());
		this.g = Math.round(255 * Math.random());
		this.b = Math.round(255 * Math.random());
	  },
	  getStyle: function () {
		return "rgba(" + this.r + "," + this.g + "," + this.b + "," + this.a + ")";
	  },
	  getHex: function () {
		for (var b = this.r.toString(16), c = this.g.toString(16), d = this.b.toString(16); 2 > b.length;) b = "0" + b;
		for (; 2 > c.length;) c = "0" + c;
		for (; 2 > d.length;) d = "0" + d;
		return "#" + b + c + d;
	  },
	  getInvertedColor: function () {
		return new ColorRGB(255 - this.r, 255 - this.g, 255 - this.b, 255 - this.a);
	  },
	  clone: function () {
		return new ColorRGB(this.r, this.g, this.b, this.a);
	  }
	};
  });
  this.START_BRANDING_SPLASH;
  ig.baked = !0;
  ig.module("plugins.branding.splash").requires("impact.impact", "impact.entity").defines(function () {
	ig.BrandingSplash = ig.Class.extend({
	  init: function () {
		ig.game.spawnEntity(EntityBranding, 0, 0);
		console.log("spawn branding");
	  }
	});
	EntityBranding = ig.Entity.extend({
	  gravityFactor: 0,
	  size: {
		x: 32,
		y: 32
	  },
	  splash: new ig.Image("branding/splash1.png"),
	  init: function (b, c, d) {
		this.parent(b, c, d);
		320 >= ig.system.width ? (this.size.x = 320, this.size.y = 200) : (this.size.x = 480, this.size.y = 240);
		this.pos.x = (ig.system.width - this.size.x) / 2;
		this.pos.y = -this.size.y - 200;
		this.endPosY = (ig.system.height - this.size.y) / 2;
		b = this.tween({
		  pos: {
			y: this.endPosY
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Bounce.EaseIn
		});
		c = this.tween({}, 2.5, {
		  onComplete: function () {
			ig.game.director.loadLevel(ig.game.director.currentLevel);
		  }
		});
		b.chain(c);
		b.start();
		this.currentAnim = this.anims.idle;
	  },
	  createClickableLayer: function () {
		console.log("Build clickable layer");
		this.checkClickableLayer("branding-splash", _SETTINGS.Branding.Logo.Link, _SETTINGS.Branding.Logo.NewWindow);
	  },
	  doesClickableLayerExist: function (b) {
		for (k in dynamicClickableEntityDivs) if (k == b) return !0;
		return !1;
	  },
	  checkClickableLayer: function (b, c, d) {
		"undefined" == typeof wm && (this.doesClickableLayerExist(b) ? (ig.game.showOverlay([b]), $("#" + b).find("[href]").attr("href", c)) : this.createClickableOutboundLayer(b, c, "media/graphics/misc/invisible.png", d));
	  },
	  createClickableOutboundLayer: function (b, c, d, e) {
		var f = ig.$new("div");
		f.id = b;
		document.body.appendChild(f);
		f = $("#" + f.id);
		f.css("float", "left");
		f.css("position", "absolute");
		if (ig.ua.mobile) {
		  var j = window.innerHeight / mobileHeight,
			n = window.innerWidth / mobileWidth;
		  f.css("left", this.pos.x * n);
		  f.css("top", this.pos.y * j);
		  f.css("width", this.size.x * n);
		  f.css("height", this.size.y * j);
		} else j = w / 2 - destW / 2, n = h / 2 - destH / 2, console.log(j, n), f.css("left", j + this.pos.x * multiplier), f.css("top", n + this.pos.y * multiplier), f.css("width", this.size.x * multiplier), f.css("height", this.size.y * multiplier);
		e ? f.html("<a target='_blank' href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>") : f.html("<a href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>");
		dynamicClickableEntityDivs[b] = {};
		dynamicClickableEntityDivs[b].width = this.size.x * multiplier;
		dynamicClickableEntityDivs[b].height = this.size.y * multiplier;
		dynamicClickableEntityDivs[b].entity_pos_x = this.pos.x;
		dynamicClickableEntityDivs[b].entity_pos_y = this.pos.y;
	  },
	  draw: function () {
		ig.system.context.fillStyle = "#ffffff";
		ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
		ig.system.context.fillStyle = "#000";
		ig.system.context.font = "12px Arial";
		ig.system.context.textAlign = "left";
		320 >= ig.system.width ? ig.system.context.fillText("powered by MarketJS.com", ig.system.width - 150, ig.system.height - 15) : ig.system.context.fillText("powered by MarketJS.com", ig.system.width - 160, ig.system.height - 15);
		this.parent();
		this.splash && ig.system.context.drawImage(this.splash.data, 0, 0, this.splash.data.width, this.splash.data.height, this.pos.x, this.pos.y, this.size.x, this.size.y);
	  }
	});
  });
  this.END_BRANDING_SPLASH;
  ig.baked = !0;
  ig.module("plugins.text-manager").defines(function () {
	ig.TextManager = ig.Class.extend({
	  id: "marketjs-impactjs-text-manager",
	  div: null,
	  fontSize: 1,
	  font: "Arial",
	  init: function () {
		this.div = document.getElementById(this.id);
		null === this.div && (this.div = document.createElement("div"), this.div.id = this.id, document.body.appendChild(this.div));
		this.div.style.visibility = "hidden";
		this.div.style.position = "absolute";
		this.div.style.height = "auto";
		this.div.style.width = "auto";
		this.div.style.float = "left";
		this.div.style.whiteSpace = "nowrap";
	  },
	  setFont: function (b, c) {
		this.font = "undefined" != typeof b ? b : this.font;
		this.fontSize = isNaN(c) ? this.size : c;
		this.div.style.fontFamily = this.font;
		this.div.style.fontSize = this.fontSize + "px";
	  },
	  getTextSize: function (b, c, d) {
		this.setFont(c, d);
		this.div.style.display = "block";
		this.div.innerHTML = b;
		b = Math.ceil(this.div.offsetWidth);
		c = Math.ceil(this.div.offsetHeight);
		this.div.style.display = "none";
		return {
		  width: b,
		  height: c
		};
	  },
	  fitWidth: function (b, c, d, e) {
		for (var f = this.getTextSize(b, c, d); f.width > e;) d -= 1, f = this.getTextSize(b, c, d);
		f.fontSize = d;
		return f;
	  },
	  wrapToWidth: function (b, c, d, e) {
		var f = {};
		b = b.split(" ");
		for (var j = []; b.length;) j.push(b.pop());
		for (var n = 0, m = 0, g = ""; j.length;) {
		  var s = j[j.length - 1];
		  0 < g.length && (s = " " + s);
		  var A = this.getTextSize(g + s, c, d);
		  A.width < e ? (g += s, n < A.width && (n = A.width), m < A.height && (m = A.height), j.pop()) : (b.push(g), g = "");
		}
		b.push(g);
		f.text = b;
		f.width = n;
		f.height = m;
		return this.result = f;
	  },
	  getHighestWidth: function (b, c, d) {
		for (var e = 0, f = 0; f < b.length; f++) {
		  var j = this.getTextSize(b[f], c, d);
		  j > e && (e = j);
		}
		return e;
	  },
	  wrapToBox: function (b, c, d, e, f) {
		for (var j = this.wrapToWidth(b, c, d, e), n = j.text.length * j.height; n > f;) d -= 0.5, j = this.wrapToWidth(b, c, d, e), n = j.text.length * j.height;
		j.fontSize = d;
		return j;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.buttons.button").requires("impact.entity", "plugins.data.vector").defines(function () {
	EntityButton = ig.Entity.extend({
	  collides: ig.Entity.COLLIDES.NEVER,
	  type: ig.Entity.TYPE.A,
	  size: new Vector2(48, 48),
	  fillColor: null,
	  zIndex: 95E3,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		!ig.global.wm && !isNaN(d.zIndex) && (this.zIndex = d.zIndex);
		b = Math.floor(256 * Math.random());
		c = Math.floor(256 * Math.random());
		d = Math.floor(256 * Math.random());
		this.fillColor = "rgba(" + b + "," + d + "," + c + ",1)";
	  },
	  clicked: function () {
		throw "no implementation on clicked()";
	  },
	  clicking: function () {
		throw "no implementation on clicking()";
	  },
	  released: function () {
		throw "no implementation on released()";
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.clickable-div-layer").requires("plugins.data.vector").defines(function () {
	ClickableDivLayer = ig.Class.extend({
	  pos: new Vector2(0, 0),
	  size: new Vector2(0, 0),
	  identifier: null,
	  invisImagePath: "media/graphics/misc/invisible.png",
	  init: function (b) {
		this.pos = new Vector2(b.pos.x, b.pos.y);
		this.size = new Vector2(b.size.x, b.size.y);
		var c = "more-games",
		  d = "www.google.com",
		  e = !1;
		b.div_layer_name && (c = b.div_layer_name);
		b.link && (d = b.link);
		b.newWindow && (e = b.newWindow);
		this.createClickableLayer(c, d, e);
	  },
	  createClickableLayer: function (b, c, d) {
		this.identifier = b;
		var e = ig.domHandler.getElementById("#" + b);
		e ? (ig.domHandler.show(e), ig.domHandler.attr(e, "href", c)) : this.createClickableOutboundLayer(b, c, this.invisImagePath, d);
	  },
	  update: function (b, c) {
		this.pos.x === b && this.pos.y === c || (ig.sizeHandler.dynamicClickableEntityDivs[this.identifier] = {}, ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width = this.size.x, ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height = this.size.y, ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x = this.pos.x, ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y = this.pos.y);
	  },
	  createClickableOutboundLayer: function (b, c, d, e) {
		var f = ig.domHandler.create("div");
		ig.domHandler.attr(f, "id", b);
		var j = ig.domHandler.create("a");
		e ? (ig.domHandler.attr(j, "href", c), ig.domHandler.attr(j, "target", "_blank")) : ig.domHandler.attr(j, "href", c);
		c = ig.domHandler.create("img");
		ig.domHandler.css(c, {
		  width: "100%",
		  height: "100%"
		});
		ig.domHandler.attr(c, "src", d);
		d = Math.min(ig.sizeHandler.scaleRatioMultiplier.x, ig.sizeHandler.scaleRatioMultiplier.y);
		if (ig.ua.mobile) {
		  e = ig.domHandler.getElementById("#canvas");
		  e = ig.domHandler.getOffsets(e);
		  var n = e.left,
			m = e.top;
		  console.log(e.left);
		  ig.sizeHandler.disableStretchToFitOnMobileFlag ? (e = Math.floor(n + this.pos.x * ig.sizeHandler.scaleRatioMultiplier.x) + "px", m = Math.floor(m + this.pos.y * ig.sizeHandler.scaleRatioMultiplier.y) + "px", n = Math.floor(this.size.x * ig.sizeHandler.scaleRatioMultiplier.x) + "px", d = Math.floor(this.size.y * ig.sizeHandler.scaleRatioMultiplier.y) + "px") : (e = Math.floor(this.pos.x * ig.sizeHandler.sizeRatio.x) + "px", m = Math.floor(this.pos.y * ig.sizeHandler.sizeRatio.y) + "px", n = Math.floor(this.size.x * ig.sizeHandler.sizeRatio.x) + "px", d = Math.floor(this.size.y * ig.sizeHandler.sizeRatio.y) + "px");
		} else e = ig.domHandler.getElementById("#canvas"), e = ig.domHandler.getOffsets(e), n = e.left, m = e.top, ig.sizeHandler.enableStretchToFitOnDesktopFlag ? (e = Math.floor(n + this.pos.x * ig.sizeHandler.sizeRatio.x) + "px", m = Math.floor(m + this.pos.y * ig.sizeHandler.sizeRatio.y) + "px", n = Math.floor(this.size.x * ig.sizeHandler.sizeRatio.x) + "px", d = Math.floor(this.size.y * ig.sizeHandler.sizeRatio.y) + "px") : (e = Math.floor(n + this.pos.x * d) + "px", m = Math.floor(m + this.pos.y * d) + "px", n = Math.floor(this.size.x * d) + "px", d = Math.floor(this.size.y * d) + "px");
		ig.domHandler.css(f, {
		  "float": "left",
		  position: "absolute",
		  left: e,
		  top: m,
		  width: n,
		  height: d,
		  "z-index": 3
		});
		ig.domHandler.addEvent(f, "mousemove", ig.input.mousemove.bind(ig.input), !1);
		ig.domHandler.appendChild(j, c);
		ig.domHandler.appendChild(f, j);
		ig.domHandler.appendToBody(f);
		ig.sizeHandler.dynamicClickableEntityDivs[b] = {};
		ig.sizeHandler.dynamicClickableEntityDivs[b].width = this.size.x;
		ig.sizeHandler.dynamicClickableEntityDivs[b].height = this.size.y;
		ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x = this.pos.x;
		ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_y = this.pos.y;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.buttons.button-branding-logo").requires("game.entities.buttons.button", "plugins.clickable-div-layer").defines(function () {
	EntityButtonBrandingLogo = EntityButton.extend({
	  type: ig.Entity.TYPE.A,
	  gravityFactor: 0,
	  logo: new ig.AnimationSheet("branding/logo.png", _SETTINGS.Branding.Logo.Width, _SETTINGS.Branding.Logo.Height),
	  zIndex: 10001,
	  size: {
		x: 64,
		y: 66
	  },
	  clickableLayer: null,
	  link: null,
	  newWindow: !1,
	  div_layer_name: "branding-logo",
	  name: "brandinglogo",
	  init: function (b, c, d) {
		this.parent(b, c, d);
		if (!ig.global.wm) {
		  if ("undefined" == typeof wm) if (_SETTINGS.Branding.Logo.Enabled) this.size.x = _SETTINGS.Branding.Logo.Width, this.size.y = _SETTINGS.Branding.Logo.Height, this.anims.idle = new ig.Animation(this.logo, 0, [0], !0), this.currentAnim = this.anims.idle, d && d.centralize && (this.pos.x = ig.system.width / 2 - this.size.x / 2, console.log("centralize true ... centering branded logo ...")), _SETTINGS.Branding.Logo.LinkEnabled && (this.link = _SETTINGS.Branding.Logo.Link, this.newWindow = _SETTINGS.Branding.Logo.NewWindow, this.clickableLayer = new ClickableDivLayer(this));else {
			this.kill();
			return;
		  }
		  this.div_layer_name = d.div_layer_name ? d.div_layer_name : "branding-logo";
		}
	  },
	  show: function () {
		var b = ig.domHandler.getElementById("#" + this.div_layer_name);
		ig.domHandler.show(b);
	  },
	  hide: function () {
		var b = ig.domHandler.getElementById("#" + this.div_layer_name);
		ig.domHandler.hide(b);
	  },
	  clicked: function () {},
	  clicking: function () {},
	  released: function () {}
	});
  });
  ig.baked = !0;
  ig.module("game.entities.branding-logo-placeholder").requires("impact.entity", "game.entities.buttons.button-branding-logo").defines(function () {
	EntityBrandingLogoPlaceholder = ig.Entity.extend({
	  gravityFactor: 0,
	  size: {
		x: 32,
		y: 32
	  },
	  _wmDrawBox: !0,
	  _wmBoxColor: "rgba(0, 0, 255, 0.7)",
	  init: function (b, c, d) {
		this.parent(b, c, d);
		if (d) switch (console.log("settings found ... using that div layer name"), b = d.div_layer_name, console.log("settings.centralize:", d.centralize), d.centralize) {
		  case "true":
			console.log("centralize true");
			centralize = !0;
			break;
		  case "false":
			console.log("centralize false");
			centralize = !1;
			break;
		  default:
			console.log("default ... centralize false"), centralize = !1;
		} else b = "branding-logo", centralize = !1;
		if ("undefined" == typeof wm) {
		  if (_SETTINGS.Branding.Logo.Enabled) try {
			ig.game.spawnEntity(EntityButtonBrandingLogo, this.pos.x, this.pos.y, {
			  div_layer_name: b,
			  centralize: centralize
			});
		  } catch (e) {
			console.log(e);
		  }
		  this.kill();
		}
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.opening-shield").requires("impact.entity").defines(function () {
	EntityOpeningShield = ig.Entity.extend({
	  size: {
		x: 48,
		y: 48
	  },
	  move: 0,
	  mIconAnim: 0,
	  shieldAnim: 0,
	  titleAnim: 0,
	  shieldImage: new ig.Image("media/graphics/opening/shield.png"),
	  mIconImage: new ig.Image("media/graphics/opening/m_icon.png"),
	  titleImage: new ig.Image("media/graphics/opening/title.png"),
	  init: function (b, c, d) {
		this.parent(b, c, d);
	  },
	  ready: function () {
		if (!ig.wm) if (_SETTINGS.DeveloperBranding.Splash.Enabled) {
		  this.initTimer = new ig.Timer(0.1);
		  try {
			ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound);
		  } catch (b) {
			console.log(b);
		  }
		} else ig.game.director.nextLevel(), ig.system.context.globalAlpha = 1, this.kill();
	  },
	  update: function () {
		this.parent();
		this.updateOriginalShieldOpening();
	  },
	  draw: function () {
		this.parent();
		ig.global.wm || (this.nextLevelTimer && 0 > this.nextLevelTimer.delta() && (ig.system.context.globalAlpha = -this.nextLevelTimer.delta()), this.drawOriginalShieldOpening());
	  },
	  updateOriginalShieldOpening: function () {
		this.initTimer && 0 < this.initTimer.delta() && (this.initTimer = null, this.sheildTimer = new ig.Timer(0.05));
		this.sheildTimer && 0 < this.sheildTimer.delta() && (3 > this.shieldAnim ? (this.shieldAnim++, this.sheildTimer.reset()) : (this.sheildTimer = null, this.moveTimer = new ig.Timer(0.001), this.mIconTimer = new ig.Timer(0.05), this.titleTimer = new ig.Timer(0.15)));
		this.moveTimer && 0 < this.moveTimer.delta() && (this.move += 0.3, this.moveTimer.reset());
		this.mIconTimer && 0 < this.mIconTimer.delta() && (12 > this.mIconAnim ? (this.mIconAnim++, this.moveTimer.reset()) : this.mIconTimer = null);
		this.titleTimer && 0 < this.titleTimer.delta() && (11 > this.titleAnim ? (this.titleAnim++, this.titleTimer.reset()) : (this.titleTimer = null, this.nextLevelTimer = new ig.Timer(1)));
		this.nextLevelTimer && 0 < this.nextLevelTimer.delta() && (this.nextLevelTimer = null, ig.game.director.nextLevel(), ig.system.context.globalAlpha = 1);
	  },
	  drawOriginalShieldOpening: function () {
		if (this.moveTimer) {
		  var b = ig.system.context;
		  b.save();
		  var c = ig.system.width / 2,
			d = ig.system.height / 2;
		  b.translate(c, d);
		  b.rotate(this.move * Math.PI / 180);
		  b.beginPath();
		  b.moveTo(0, 0);
		  for (var e = 0, f = 1; 48 >= f; f += 1) b.lineTo(0 + 800 * Math.cos(2 * f * Math.PI / 48), 0 + 800 * Math.sin(2 * f * Math.PI / 48)), e++, 2 == e && (e = 0, b.lineTo(0, 0));
		  b.translate(-c, -d);
		  c = b.createRadialGradient(c, d, 100, c, d, 250);
		  c.addColorStop(0, "rgba(255,255,255,0.1)");
		  c.addColorStop(1, "rgba(0,0,0,0)");
		  b.fillStyle = c;
		  b.fill();
		  b.restore();
		}
		this.shieldImage.drawTile(ig.system.width / 2 - 91, 0 - (768 - ig.system.height) / 2, this.shieldAnim, 182, 768);
		this.moveTimer && (this.mIconImage.drawTile(ig.system.width / 2 - 96, ig.system.height / 2 - 70, this.mIconAnim, 166, 160), this.titleImage.drawTile(ig.system.width / 2 - 204, ig.system.height / 2 + 100, this.titleAnim, 409, 76));
		ig.system.context.globalAlpha = 1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function () {
	EntityOpeningKitty = ig.Entity.extend({
	  size: {
		x: 48,
		y: 48
	  },
	  kittyAnim: -1,
	  kittyImage: new ig.Image("media/graphics/opening/kitty.png"),
	  kittyTitleImage: new ig.Image("media/graphics/opening/kittytitle.png"),
	  soundKey: "kittyopeningSound",
	  init: function (b, c, d) {
		this.parent(b, c, d);
	  },
	  ready: function () {
		if (!ig.wm) if (_SETTINGS.DeveloperBranding.Splash.Enabled) {
		  this.initTimer = new ig.Timer(0.1);
		  try {
			ig.soundHandler.sfxPlayer.play(this.soundKey);
		  } catch (b) {
			console.log(b);
		  }
		} else ig.game.director.nextLevel(), ig.system.context.globalAlpha = 1, this.kill();
	  },
	  update: function () {
		this.parent();
		this.updateKittyOpening();
	  },
	  draw: function () {
		this.parent();
		ig.global.wm || (this.nextLevelTimer && 0 > this.nextLevelTimer.delta() && (ig.system.context.globalAlpha = -this.nextLevelTimer.delta()), this.drawKittyOpening());
	  },
	  updateKittyOpening: function () {
		this.initTimer && 0 < this.initTimer.delta() && (this.initTimer = null, this.kittyTimer = new ig.Timer(0.15));
		this.kittyTimer && 0 < this.kittyTimer.delta() && (7 > this.kittyAnim ? (this.kittyAnim++, this.kittyTimer.reset()) : (this.kittyTimer = null, this.nextLevelTimer = new ig.Timer(2)));
		this.nextLevelTimer && 0 < this.nextLevelTimer.delta() && (this.nextLevelTimer = null, ig.game.director.nextLevel(), ig.system.context.globalAlpha = 1);
	  },
	  drawKittyOpening: function () {
		var b = ig.system.context.createLinearGradient(0, 0, 0, ig.system.height);
		b.addColorStop(0, "#ffed94");
		b.addColorStop(1, "#ffcd85");
		ig.system.context.fillStyle = b;
		ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
		0 <= this.kittyAnim && (this.kittyImage.drawTile(ig.system.width / 2 - this.kittyImage.width / 8, ig.system.height / 2 - this.kittyImage.height / 4, this.kittyAnim, 218, 325), this.kittyTitleImage.drawTile(ig.system.width / 2 - this.kittyTitleImage.width / 2, ig.system.height / 2 + this.kittyImage.height / 4 + 10, this.kittyAnim, 380, 37));
		ig.system.context.globalAlpha = 1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.pointer").requires("impact.entity").defines(function () {
	EntityPointer = ig.Entity.extend({
	  checkAgainst: ig.Entity.TYPE.BOTH,
	  size: new Vector2(1, 1),
	  isFirstPressed: !1,
	  isPressed: !1,
	  isReleased: !1,
	  isHovering: !1,
	  hoveringItem: null,
	  objectArray: [],
	  clickedObjectList: [],
	  ignorePause: !0,
	  zIndex: 5500,
	  check: function (b) {
		this.objectArray.push(b);
	  },
	  clickObject: function (b) {
		this.isFirstPressed && "function" == typeof b.clicked && (b.clicked(), this.addToClickedObjectList(b));
		this.isPressed && !this.isReleased && "function" == typeof b.clicking && b.clicking();
		this.isReleased && "function" == typeof b.released && (b.released(), this.removeFromClickedObjectList(b));
	  },
	  refreshPos: function () {
		this.pos = ig.game.io.getClickPos();
	  },
	  update: function () {
		this.parent();
		this.refreshPos();
		var b = null,
		  c = -1;
		for (a = this.objectArray.length - 1; -1 < a; a--) this.objectArray[a].zIndex > c && (c = this.objectArray[a].zIndex, b = this.objectArray[a]);
		if (null != b) null != this.hoveringItem ? this.hoveringItem != b && ("function" == typeof this.hoveringItem.leave && this.hoveringItem.leave(), "function" == typeof b.over && b.over()) : "function" == typeof b.over && b.over(), this.hoveringItem = b, this.clickObject(b), this.objectArray = [];else if (null != this.hoveringItem && "function" == typeof this.hoveringItem.leave && (this.hoveringItem.leave(), this.hoveringItem = null), this.isReleased) {
		  for (c = 0; c < this.clickedObjectList.length; c++) {
			var d = this.clickedObjectList[c];
			"function" == typeof d.releasedOutside && d.releasedOutside();
		  }
		  this.clickedObjectList = [];
		}
		this.targetObject = b;
		this.isFirstPressed = ig.input.pressed("click");
		this.isReleased = ig.input.released("click");
		this.isPressed = ig.input.state("click");
	  },
	  addToClickedObjectList: function (b) {
		this.clickedObjectList.push(b);
	  },
	  removeFromClickedObjectList: function (b) {
		for (var c = [], d = 0; d < this.clickedObjectList.length; d++) {
		  var e = this.clickedObjectList[d];
		  e != b && c.push(e);
		}
		this.clickedObjectList = c;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function () {
	EntityPointerSelector = EntityPointer.extend({
	  zIndex: 1E3,
	  _wmDrawBox: !0,
	  _wmBoxColor: "rgba(0, 0, 255, 0.7)",
	  size: {
		x: 20,
		y: 20
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.select").requires("impact.entity").defines(function () {
	EntitySelect = ig.Entity.extend({
	  type: ig.Entity.TYPE.B,
	  checkAgainst: ig.Entity.TYPE.A,
	  collides: ig.Entity.COLLIDES.NEVER,
	  canSelect: !1,
	  canSelectTimerDuration: 0.35,
	  zIndex: 99999,
	  isHovering: !1,
	  isSelected: !1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.canSelectTimer = new ig.Timer(this.canSelectTimerDuration);
	  },
	  doesClickableLayerExist: function (b) {
		for (k in dynamicClickableEntityDivs) if (k == b) return !0;
		return !1;
	  },
	  checkClickableLayer: function (b, c, d) {
		"undefined" == typeof wm && (this.doesClickableLayerExist(b) ? (ig.game.showOverlay([b]), $("#" + b).find("[href]").attr("href", c)) : this.createClickableOutboundLayer(b, c, "media/graphics/misc/invisible.png", d));
	  },
	  createClickableOutboundLayer: function (b, c, d, e) {
		var f = ig.$new("div");
		f.id = b;
		document.body.appendChild(f);
		$("#" + f.id).css("float", "left");
		$("#" + f.id).css("width", this.size.x * multiplier);
		$("#" + f.id).css("height", this.size.y * multiplier);
		$("#" + f.id).css("position", "absolute");
		var j = w / 2 - destW / 2,
		  n = h / 2 - destH / 2;
		w == mobileWidth ? ($("#" + f.id).css("left", this.pos.x), $("#" + f.id).css("top", this.pos.y)) : ($("#" + f.id).css("left", j + this.pos.x * multiplier), $("#" + f.id).css("top", n + this.pos.y * multiplier));
		e ? $("#" + f.id).html("<a target='_blank' href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>") : $("#" + f.id).html("<a href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>");
		dynamicClickableEntityDivs[b] = {};
		dynamicClickableEntityDivs[b].width = $("#" + f.id).width();
		dynamicClickableEntityDivs[b].height = $("#" + f.id).height();
		dynamicClickableEntityDivs[b].entity_pos_x = this.pos.x;
		dynamicClickableEntityDivs[b].entity_pos_y = this.pos.y;
	  },
	  hovered: function () {
		this.isHovering = !0;
		this.dehoverOthers();
	  },
	  dehoverOthers: function () {
		var b = ig.game.getEntitiesByType(EntitySelect);
		for (i = 0; i < b.length; i++) b[i] != this && (b[i].isHovering = !1);
	  },
	  deselectOthers: function () {
		var b = ig.game.getEntitiesByType(EntitySelect);
		for (i = 0; i < b.length; i++) b[i] != this && (b[i].isSelected = !1);
	  },
	  update: function () {
		this.parent();
		this.canSelectTimer && 0 < this.canSelectTimer.delta() && (this.canSelect = !0, this.canSelectTimer = null);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-controller").requires("impact.entity").defines(function () {
	EntityPlayController = ig.Entity.extend({
	  background: null,
	  lands: {},
	  levelData: {},
	  texts: {
		bomb: null,
		score: null,
		level: null
	  },
	  buttons: {
		start: null
	  },
	  enemy: {
		left: [],
		right: [],
		leftIndex: 0,
		rightIndex: 0,
		leftIntervalDistance: 0,
		rightIntervalDistance: 0,
		leftSpawning: !1,
		rightSpawning: !1,
		leftNextSpawn: null,
		rightNextSpawn: null,
		leftLastSpawn: null,
		rightLastSpawn: null
	  },
	  popup: {},
	  screenHover: null,
	  endTimer: new ig.Timer(3),
	  isEnd: !1,
	  FILTER: {
		BOUNDARY: 2,
		CONCRETE: 4
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.levelData = ig.game.levelProvider.getLevelData(ig.game.level), ig.game.resetScoreVars(), ig.game.availableBomb = this.levelData.bomb, this.background = ig.game.spawnEntity(EntityPlayBackground, 0, 0, {
		  manager: this
		}), this.zIndex = ig.game.getHighestZ(), this.createLands(), this.pointer = ig.game.spawnEntity(EntityPlayPointer, -9999, -9999, {
		  manager: this,
		  zIndex: this.zIndex + 5
		}), this.createBridge(), this.createEnemies(), this.initTexts(), this.initButtons(), this.screenHover = ig.game.spawnEntity(EntityScreenHover, 0, 0, {
		  manager: this
		}), this.endTimer.reset(), this.endTimer.pause(), this.texts.level.show(), this.texts.bomb.show(), ig.world.SetGravity(new Box2D.Common.Math.b2Vec2(0, 10)), ig.game.speed = 1, ig.game.setMode("planting"), ig.game.sortEntitiesDeferred(), this.startTutorial());
	  },
	  createLands: function () {
		var b = ig.game.spawnEntity(EntityPlayLand, -9999, -9999, {
		  manager: this,
		  left: !0,
		  zIndex: this.zIndex + 6,
		  map: this.levelData.land.left,
		  showingLand: this.levelData.showingLand
		});
		this.lands.left = b;
		b = ig.game.spawnEntity(EntityPlayLand, -9999, -9999, {
		  manager: this,
		  left: !1,
		  zIndex: this.zIndex + 6,
		  map: this.levelData.land.right,
		  showingLand: this.levelData.showingLand
		});
		this.lands.right = b;
		ig.game.spawnEntity(EntityPlayLandBottom, 0, ig.system.height - 30, {
		  manager: this
		});
	  },
	  createBridge: function () {
		this.bridge = ig.game.spawnEntity(EntityPlayBridge, 0, 0, {
		  manager: this,
		  pointer: this.pointer,
		  shapes: this.levelData.bridge,
		  ropes: this.levelData.rope,
		  lands: this.lands,
		  zIndex: this.zIndex + 2
		});
	  },
	  onBridgeCompleted: function () {
		for (var b in this.lands) this.lands[b].createLandFixture();
	  },
	  createEnemies: function () {
		var b, c;
		this.enemy = ig.copy(this.levelData.enemy);
		for (var d in this.levelData.enemy) if ("left" === d || "right" === d) {
		  b = this.levelData.enemy[d];
		  this.enemy[d] = [];
		  for (var e = 0; e < b.length; e++) c = b[e], c = 0 === c ? ig.game.spawnEntity(EntityPlayEnemy, -9999, -9999, {
			manager: this,
			zIndex: this.zIndex + 1,
			lands: this.lands,
			goToLeft: "right" === d
		  }) : 1 === c ? ig.game.spawnEntity(EntityPlayEnemyVehicle, -9999, -9999, {
			manager: this,
			vehicleType: "car",
			zIndex: this.zIndex + 1,
			lands: this.lands,
			goToLeft: "right" === d
		  }) : ig.game.spawnEntity(EntityPlayEnemyVehicle, -9999, -9999, {
			manager: this,
			vehicleType: "tank",
			zIndex: this.zIndex + 1,
			lands: this.lands,
			goToLeft: "right" === d
		  }), this.enemy[d].push(c), ig.game.addEnemy();
		}
	  },
	  initTexts: function () {
		this.texts.level = ig.game.spawnEntity(EntityPlayTextLevel, ig.system.width / 2, 50, {
		  manager: this,
		  textId: "level",
		  zIndex: this.zIndex + 6
		});
		this.texts.bomb = ig.game.spawnEntity(EntityPlayTextBomb, ig.system.width / 2, 100, {
		  manager: this,
		  textId: "bomb",
		  zIndex: this.zIndex + 6
		});
		this.texts.score = ig.game.spawnEntity(EntityPlayTextScore, ig.system.width / 2, 100, {
		  manager: this,
		  textId: "score",
		  zIndex: this.zIndex + 6
		});
	  },
	  initButtons: function () {
		var b = ig.system.width / 2 + this.levelData.startOffset.x;
		this.buttons.start = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, ig.system.height - 10 + this.levelData.startOffset.y, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-start",
		  buttonId: "start",
		  autoShow: !0,
		  startEnable: !1,
		  staticZ: !0,
		  showZ: this.zIndex + 6
		});
		this.buttons.settings = ig.game.spawnEntity(EntityButtonIdleHoverClick, ig.system.width - 10, 10, {
		  manager: this,
		  align: "right top",
		  imageName: "button-icon-settings-small",
		  buttonId: "settings",
		  autoShow: !0,
		  startEnable: !0,
		  staticZ: !0,
		  showZ: this.zIndex + 4
		});
		b = this.buttons.settings.pos.x - 10;
		this.buttons.fastforward = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, 10, {
		  manager: this,
		  align: "right top",
		  imageName: "button-icon-speedup-small",
		  buttonId: "fastforward",
		  autoShow: !1,
		  staticZ: !0,
		  showZ: this.zIndex + 4
		});
	  },
	  startTutorial: function () {
		1 === ig.game.level && (this.pointer.setCursorImage(!1), this.tutorial = ig.game.spawnEntity(EntityPopupTutorial, -9999, -9999, {
		  manager: this,
		  screenHover: this.screenHover
		}));
	  },
	  update: function () {
		this.parent();
		this.updateButtons();
		this.updateEnemy();
		this.checkEndGameTimer();
	  },
	  updateButtons: function () {
		this.buttons.start && (0 < ig.game.plantedBomb ? this.buttons.start.isEnabled() || this.buttons.start.enable() : this.buttons.start.isEnabled() && this.buttons.start.disable());
	  },
	  checkEndGameTimer: function () {
		this.checkingEndGame && 0 <= this.endTimer.delta() && (this.endGame(), this.endTimer.pause(), this.checkingEndGame = !1);
	  },
	  onButtonClicked: function () {},
	  onButtonReleased: function (b) {
		"start" === b ? this.runDetonateMode() : "settings" === b ? this.spawnSettings() : "fastforward" === b && (1 < ig.game.speed ? (ig.game.speed = 1, this.buttons.fastforward.setImage("button-icon-speedup-small")) : (ig.game.speed = 2, this.buttons.fastforward.setImage("button-icon-play-small")));
	  },
	  onTextShown: function () {},
	  onTextHidden: function (b) {
		"bomb" === b && (this.texts.score.show(), ig.game.setMode("detonate"));
	  },
	  runDetonateMode: function () {
		ig.game.setMode("transition");
		this.texts.bomb.hide();
		this.buttons.start.hide();
		this.buttons.settings.setImage("button-icon-pause-small");
		this.buttons.fastforward.show();
		this.startEnemy();
	  },
	  startEnemy: function () {
		0 < this.enemy.left.length && (this.enemy.leftIndex = 0, this.nextLeftEnemy());
		0 < this.enemy.right.length && (this.enemy.rightIndex = 0, this.nextRightEnemy());
	  },
	  nextLeftEnemy: function () {
		this.enemy.leftLastSpawn = this.enemy.left[this.enemy.leftIndex];
		this.enemy.leftLastSpawn.start();
		this.enemy.leftIndex++;
		this.enemy.leftIndex < this.enemy.left.length ? (this.enemy.leftNextSpawn = this.enemy.left[this.enemy.leftIndex], this.enemy.leftSpawning = !0) : this.enemy.leftSpawning = !1;
	  },
	  nextRightEnemy: function () {
		this.enemy.rightLastSpawn = this.enemy.right[this.enemy.rightIndex];
		this.enemy.rightLastSpawn.start();
		this.enemy.rightIndex++;
		this.enemy.rightIndex < this.enemy.right.length ? (this.enemy.rightNextSpawn = this.enemy.right[this.enemy.rightIndex], this.enemy.rightSpawning = !0) : this.enemy.rightSpawning = !1;
	  },
	  updateEnemy: function () {
		if (this.enemy.leftSpawning) {
		  var b = this.enemy.leftNextSpawn.pos.x - this.enemy.leftLastSpawn.pos.x,
			c = this.enemy.leftNextSpawn.pos.y - this.enemy.leftLastSpawn.pos.y,
			b = this.getLength(b, c);
		  b >= this.enemy.leftIntervalDistance && this.nextLeftEnemy();
		}
		this.enemy.rightSpawning && (b = this.enemy.rightNextSpawn.pos.x - this.enemy.rightLastSpawn.pos.x, c = this.enemy.rightNextSpawn.pos.y - this.enemy.rightLastSpawn.pos.y, b = this.getLength(b, c), b >= this.enemy.rightIntervalDistance && this.nextRightEnemy());
	  },
	  getLength: function (b, c) {
		return Math.sqrt(b * b + c * c);
	  },
	  onBombExplode: function (b) {
		for (var c = [this.enemy.right, this.enemy.left], d, e = 0; e < c.length; e++) {
		  d = c[e];
		  for (var f = 0; f < d.length; f++) d[f].onBombExplode(b);
		}
		this.checkEndGame();
	  },
	  spawnSettings: function () {
		this.pointer.setCursorImage(!1);
		this.popupSettings = ig.game.spawnEntity(EntityPopupSettings, 0, 0, {
		  manager: this,
		  homeMode: !1,
		  pausingGame: "detonate" === ig.game.mode,
		  screenHover: this.screenHover,
		  pointer: this.pointer
		});
	  },
	  onPopupButtonClicked: function (b, c) {
		"settings" === b && ("back" === c ? this.popupSettings.hide() : "restart" === c ? (ig.game.resumeGame(), ig.game.director.reloadLevel()) : ig.game.director.jumpTo(LevelMenu));
	  },
	  onPopupHidden: function (b) {
		"settings" === b ? ig.game.resumeGame() : "tutorial" === b && ig.game.save("tutorial", !1);
		this.pointer.setCursorImage(!0);
	  },
	  checkEndGame: function () {
		if (!this.isEnd) {
		  var b = ig.game.plantedBomb == ig.game.explodedBomb;
		  ig.game.enemyPassed + ig.game.enemyKilled >= ig.game.enemyNumber && b && (this.endTimer.reset(), this.checkingEndGame = !0);
		}
	  },
	  endGame: function () {
		this.isEnd = !0;
		ig.game.speed = 1;
		this.pointer.setCursorImage(!1);
		ig.game.updateScoreStar();
		ig.game.saveLevelData();
		ig.game.updateNextLevel();
		console.log("API_END_GAME", ig.game.score);
		this.screenHover.show();
		this.popup.result = ig.game.spawnEntity(EntityPopupResult, -9999, -9999, {
		  manager: this,
		  screenHover: this.screenHover
		});
	  },
	  onPolygonKilled: function () {
		this.checkEndGame();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-background").requires("impact.entity").defines(function () {
	EntityPlayBackground = ig.Entity.extend({
	  image: new ig.Image("media/graphics/game/background.png"),
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.size.x = this.image.width;
		this.size.y = this.image.height;
		this.pos.x = (ig.system.width - this.size.x) / 2;
		this.pos.y = (ig.system.height - this.size.y) / 2;
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
		this.context.save();
		this.context.drawImage(this.image.data, this.pos.x, this.pos.y);
		this.context.restore();
	  }
	});
  });
  ig.baked = !0;
  ig.module("plugins.box2d.entity").requires("impact.entity", "plugins.box2d.game").defines(function () {
	ig.Box2DEntity = ig.Entity.extend({
	  body: null,
	  angle: 0,
	  box2dType: null,
	  dynamicType: null,
	  density: null,
	  friction: null,
	  restitution: null,
	  rotate: 0,
	  gravityFactor: 0,
	  collides: ig.Entity.COLLIDES.NEVER,
	  previousBodyPosition: {
		x: 0,
		y: 0
	  },
	  previousBodyAngle: 0,
	  slowTime: 0,
	  speedAffected: !0,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || this.createBody();
	  },
	  createBody: function () {
		var b = new Box2D.Dynamics.b2BodyDef();
		b.position = new Box2D.Common.Math.b2Vec2((this.pos.x + this.size.x / 2) * Box2D.SCALE, (this.pos.y + this.size.y / 2) * Box2D.SCALE);
		this.previousBodyPosition = {
		  x: b.position.x,
		  y: b.position.y
		};
		this.angle && (b.angle = this.angle);
		this.previousBodyAngle = b.angle;
		null == this.dynamicType || 0 == this.dynamicType ? b.type = Box2D.Dynamics.b2Body.b2_dynamicBody : 1 == this.dynamicType ? b.type = Box2D.Dynamics.b2Body.b2_kinematicBody : 2 == this.dynamicType && (b.type = Box2D.Dynamics.b2Body.b2_staticBody);
		this.body = ig.world.CreateBody(b);
		this.body.entity = this;
		b = this.fixture = new Box2D.Dynamics.b2FixtureDef();
		null == this.box2dType || 0 == this.box2dType ? (b.shape = new Box2D.Collision.Shapes.b2PolygonShape(), b.shape.SetAsBox(this.size.x / 2 * Box2D.SCALE, this.size.y / 2 * Box2D.SCALE)) : 1 == this.box2dType ? (b.shape = new Box2D.Collision.Shapes.b2CircleShape(), b.shape.SetRadius(this.size.x / 2 * Box2D.SCALE)) : 2 == this.box2dType && (b.shape = new Box2D.Collision.Shapes.b2PolygonShape(), b.shape.SetAsArray(this.vertices, this.vertices.length));
		this.density && (b.density = this.density);
		this.friction && (b.friction = this.friction);
		this.restitution && (b.restitution = this.restitution);
		this.body.CreateFixture(b);
		this.body.SetUserData(this);
	  },
	  update: function () {
		for (var b = 0; b < ig.game.speed; b++) {
		  var c = this.body.GetPosition();
		  this.previousBodyPosition = {
			x: this.pos.x,
			y: this.pos.y
		  };
		  this.pos = {
			x: c.x / Box2D.SCALE - this.size.x / 2,
			y: c.y / Box2D.SCALE - this.size.y / 2
		  };
		  this.previousBodyAngle = this.angle;
		  this.angle = this.body.GetAngle().round(2);
		  this.currentAnim && (this.currentAnim.update(), this.currentAnim.angle = this.angle);
		}
	  },
	  beginContact: function () {},
	  endContact: function () {},
	  postSolve: function () {},
	  preSolve: function () {},
	  processCollisionQueues: function () {
		for (var b in this.checkQueue) {
		  var c = this.checkQueue[b];
		  0 < this.entityContactCount[b] ? this.check(c) : delete this.checkQueue[b];
		}
		for (var d in this.collideQueue) for (b in this.collideQueue[d]) c = this.collideQueue[d][b], this.collideWith(c, d), delete this.collideQueue[d][b];
	  },
	  kill: function () {
		this.body && ig.game.queueDestroyBody(this.body);
		this.parent();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-land").requires("plugins.box2d.entity").defines(function () {
	EntityPlayLand = ig.Box2DEntity.extend({
	  bridgePart: !1,
	  gravityFactor: 0,
	  size: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  sizeOffset: {
		x: 0,
		y: -12
	  },
	  left: !0,
	  image: {
		left: new ig.Image("media/graphics/game/land-left.png"),
		right: new ig.Image("media/graphics/game/land-right.png")
	  },
	  selectedImage: null,
	  imagePos: {
		x: 0,
		y: 0
	  },
	  zIndex: 2,
	  box2dType: 0,
	  dynamicType: 2,
	  density: 100,
	  friction: 1,
	  restitution: 0,
	  angle: 0,
	  joints: [],
	  jointsAnchor: [],
	  isWall: !0,
	  shapes: {},
	  showingLand: !0,
	  igPos: {},
	  vertices: [],
	  WIDTH: 200,
	  VERTICES: {
		LEFT: [{
		  x: 0,
		  y: 0
		}, {
		  x: 58,
		  y: 26
		}, {
		  x: 168,
		  y: 199
		}, {
		  x: 0,
		  y: 199
		}],
		RIGHT: [{
		  x: -168,
		  y: 199
		}, {
		  x: -53,
		  y: 26
		}, {
		  x: 0,
		  y: 2
		}, {
		  x: 0,
		  y: 199
		}]
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.size.x = this.WIDTH;
		this.size.y = ig.system.width - this.map.y;
		this.left ? (this.selectedImage = this.image.left, this.pos.x = this.map.x - this.size.x, this.imagePos.x = this.pos.x + this.size.x) : (this.selectedImage = this.image.right, this.pos.x = this.map.x, this.imagePos.x = this.pos.x - this.selectedImage.width);
		this.pos.y = this.map.y;
		this.imagePos.y = this.pos.y + this.sizeOffset.y;
		this.igPos = ig.copy(this.pos);
		this.initVertices();
		this._createBody();
		this.initFilter();
	  },
	  initVertices: function () {
		var b = this.igPos.x + this.size.x / 2,
		  c = this.igPos.y + this.size.y / 2;
		this.vertices = ig.copy(this.VERTICES[this.left ? "LEFT" : "RIGHT"]);
		for (var d = 0; d < this.vertices.length; d++) this.vertices[d].x = this.left ? (this.vertices[d].x + this.igPos.x + this.size.x - b) * Box2D.SCALE : (this.igPos.x + this.vertices[d].x - b) * Box2D.SCALE, this.vertices[d].y = (this.vertices[d].y + this.igPos.y - c) * Box2D.SCALE;
	  },
	  createBody: function () {},
	  _createBody: function () {
		var b = new Box2D.Dynamics.b2BodyDef();
		b.position = new Box2D.Common.Math.b2Vec2((this.pos.x + this.size.x / 2) * Box2D.SCALE, (this.pos.y + this.size.y / 2) * Box2D.SCALE);
		this.previousBodyPosition = {
		  x: b.position.x,
		  y: b.position.y
		};
		b.angle = this.angle;
		this.previousBodyAngle = b.angle;
		b.type = Box2D.Dynamics.b2Body.b2_staticBody;
		this.body = ig.world.CreateBody(b);
		this.body.entity = this;
		b = new Box2D.Dynamics.b2FixtureDef();
		b.shape = new Box2D.Collision.Shapes.b2PolygonShape();
		b.shape.SetAsBox(this.size.x / 2 * Box2D.SCALE, this.size.y / 2 * Box2D.SCALE);
		b.density = this.density;
		b.friction = this.friction;
		b.restitution = this.restitution;
		this.fixture = this.body.CreateFixture(b);
		this.body.SetUserData(this);
	  },
	  initFilter: function () {
		this.setFilter(ig.game.CATEGORY_BITS.LAND, ig.game.CATEGORY_BITS.ENEMY | ig.game.CATEGORY_BITS.FRAGMENT | ig.game.CATEGORY_BITS.BRIDGE);
	  },
	  setFilter: function (b, c) {
		this.filterData = new Box2D.Dynamics.b2FilterData();
		this.filterData.categoryBits = b;
		this.filterData.maskBits = c;
		this.fixture.SetFilterData(this.filterData);
	  },
	  createLandFixture: function () {
		if (this.showingLand) {
		  fixture = new Box2D.Dynamics.b2FixtureDef();
		  fixture.shape = new Box2D.Collision.Shapes.b2PolygonShape();
		  fixture.shape.SetAsVector(this.vertices, this.vertices.length);
		  fixture.density = this.density;
		  fixture.friction = this.friction;
		  fixture.restitution = this.restitution;
		  var b = new Box2D.Dynamics.b2FilterData();
		  b.categoryBits = ig.game.CATEGORY_BITS.LAND;
		  b.maskBits = ig.game.CATEGORY_BITS.ENEMY | ig.game.CATEGORY_BITS.FRAGMENT | ig.game.CATEGORY_BITS.BRIDGE;
		  fixture = this.body.CreateFixture(fixture);
		  fixture.SetFilterData(b);
		}
	  },
	  setSizeByImage: function () {
		this.size.x = this.selectedImage.width + this.sizeOffset.x;
		this.size.y = this.selectedImage.height + this.sizeOffset.y;
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
		this.showingLand && (this.context.save(), this.context.drawImage(this.selectedImage.data, this.imagePos.x, this.imagePos.y), this.context.restore());
	  },
	  addJointList: function (b, c) {
		this.jointsAnchor.push(c);
		this.joints.push(b);
	  },
	  getCenter: function () {
		var b = this.body.GetPosition();
		return {
		  x: Math.round(b.x / Box2D.SCALE),
		  y: Math.round(b.y / Box2D.SCALE)
		};
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-land-bottom").requires("plugins.box2d.entity").defines(function () {
	EntityPlayLandBottom = ig.Box2DEntity.extend({
	  bridgePart: !1,
	  gravityFactor: 0,
	  size: {
		x: 0,
		y: 0
	  },
	  zIndex: 2,
	  box2dType: 0,
	  dynamicType: 2,
	  density: 100,
	  friction: 1,
	  restitution: 0,
	  angle: 0,
	  joints: [],
	  jointsAnchor: [],
	  isWall: !0,
	  shapes: {},
	  igPos: {},
	  vertices: [],
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.size.x = ig.system.width;
		this.size.y = 30;
		this.pos.x = 0;
		this.pos.y = ig.system.height;
		this.igPos = ig.copy(this.pos);
		this._createBody();
		this.initFilter();
	  },
	  createBody: function () {},
	  _createBody: function () {
		var b = new Box2D.Dynamics.b2BodyDef();
		b.position = new Box2D.Common.Math.b2Vec2((this.pos.x + this.size.x / 2) * Box2D.SCALE, (this.pos.y + this.size.y / 2) * Box2D.SCALE);
		this.previousBodyPosition = {
		  x: b.position.x,
		  y: b.position.y
		};
		b.angle = this.angle;
		this.previousBodyAngle = b.angle;
		b.type = Box2D.Dynamics.b2Body.b2_staticBody;
		this.body = ig.world.CreateBody(b);
		this.body.entity = this;
		b = new Box2D.Dynamics.b2FixtureDef();
		b.shape = new Box2D.Collision.Shapes.b2PolygonShape();
		b.shape.SetAsBox(this.size.x / 2 * Box2D.SCALE, this.size.y / 2 * Box2D.SCALE);
		b.density = this.density;
		b.friction = this.friction;
		b.restitution = this.restitution;
		this.fixture = this.body.CreateFixture(b);
		this.body.SetUserData(this);
	  },
	  initFilter: function () {
		this.setFilter(ig.game.CATEGORY_BITS.BASE_LAND, ig.game.CATEGORY_BITS.BASE_LAND);
	  },
	  setFilter: function (b, c) {
		this.filterData = new Box2D.Dynamics.b2FilterData();
		this.filterData.categoryBits = b;
		this.filterData.maskBits = c;
		this.fixture.SetFilterData(this.filterData);
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
	  },
	  addJointList: function (b, c) {
		this.jointsAnchor.push(c);
		this.joints.push(b);
	  },
	  getCenter: function () {
		var b = this.body.GetPosition();
		return {
		  x: Math.round(b.x / Box2D.SCALE),
		  y: Math.round(b.y / Box2D.SCALE)
		};
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-pointer").requires("game.entities.pointer").defines(function () {
	EntityPlayPointer = EntityPointer.extend({
	  worldPosition: {},
	  images: {
		bomb: {
		  image: new ig.Image("media/graphics/game/pointer-bomb.png"),
		  center: {},
		  translate: {},
		  offset: {
			x: 0,
			y: 0
		  }
		},
		taking: {
		  image: new ig.Image("media/graphics/game/pointer-hand-take.png"),
		  center: {},
		  translate: {},
		  offset: {
			x: 0,
			y: 0
		  }
		},
		point: {
		  image: new ig.Image("media/graphics/game/pointer-hand-point.png"),
		  center: {},
		  translate: {},
		  offset: {
			x: -9,
			y: 30
		  }
		}
	  },
	  selectedImage: {},
	  angle: 0,
	  currentPointer: {},
	  snapping: !1,
	  snapPosition: {},
	  targetEntity: null,
	  hoveredBox2DFixtureID: null,
	  clickedBox2DFixtureID: null,
	  firstClick: !1,
	  checkingBox2D: !0,
	  usingImage: !0,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.context = ig.system.context;
		this.worldPosition = new Box2D.Common.Math.b2Vec2(this.pos.x * Box2D.SCALE, this.pos.y * Box2D.SCALE);
		this.initImages();
		this.selectedImage = this.images.bomb;
	  },
	  initImages: function () {
		for (var b in this.images) {
		  var c = this.images[b];
		  c.center = {
			x: -c.image.width / 2,
			y: -c.image.height / 2
		  };
		}
	  },
	  update: function () {
		this.parent();
		this.usingImage && (ig.game.isPlantingMode() && (this.checkBox2DRelease(), this.checkBox2D(), this.checkBox2DClick()), this.updateSnapPosition(), this.updatePointerImage());
	  },
	  check: function (b) {
		if ("bomb" === b.name || "button" === b.name) this.checkingBox2D = !1, this.hoveringBomb || (this.hoveringBomb = !0);
		this.parent(b);
	  },
	  checkBox2D: function () {
		this.snapping = !1;
		this.checkingBox2D && (this.worldPosition.Set(this.pos.x * Box2D.SCALE, this.pos.y * Box2D.SCALE), ig.world.QueryPoint(this.onHoveringBox2D.bind(this), this.worldPosition));
		this.checkingBox2D = !0;
	  },
	  checkBox2DClick: function () {
		if (this.snapping && ig.input.pressed("click") && (this.firstClick = !0, this.clickedBox2DFixtureID = this.hoveredBox2DFixtureID, "function" === typeof this.targetEntity.onBox2DClicked)) this.targetEntity.onBox2DClicked();
	  },
	  checkBox2DRelease: function () {
		if (this.targetEntity && ig.input.released("click") && this.firstClick) {
		  if (this.snapping) {
			if (this.clickedBox2DFixtureID === this.hoveredBox2DFixtureID) {
			  if ("function" === typeof this.targetEntity.onBox2DClickReleased) this.targetEntity.onBox2DClickReleased();
			} else {
			  if ("function" === typeof this.targetEntity.onBox2DClickReleasedOutside) this.targetEntity.onBox2DClickReleasedOutside();
			}
		  } else if ("function" === typeof this.targetEntity.onBox2DClickReleasedOutside) this.targetEntity.onBox2DClickReleasedOutside();
		  this.targetEntity = null;
		  this.firstClick = !1;
		}
	  },
	  onHoveringBox2D: function (b) {
		var c = b.GetBody().GetUserData();
		null !== c && c.isBridgePolygon && (this.snapping = !0, this.targetEntity = c, this.targetFixture = b, this.hoveredBox2DFixtureID = b.GetUserData().id);
	  },
	  updatePointerImage: function () {
		ig.game.isPlantingMode() ? this.hoveringBomb || 1 > ig.game.availableBomb ? (this.selectedImage = this.images.taking, this.hoveringBomb = !1) : this.selectedImage = this.images.bomb : (this.snapping = !1, this.selectedImage = this.images.point);
	  },
	  updateSnapPosition: function () {
		this.snapping && (this.snapPosition = this.targetEntity.getSnapPositionOn(this.targetFixture, this.pos.x, this.pos.y));
	  },
	  draw: function () {
		this.parent();
		this.drawImage();
	  },
	  drawImage: function () {
		!ig.ua.mobile && this.usingImage && (this.context.save(), this.snapping ? (this.context.translate(this.snapPosition.x + this.selectedImage.offset.x, this.snapPosition.y + this.selectedImage.offset.y), this.context.rotate(this.snapPosition.a), this.context.drawImage(this.selectedImage.image.data, this.selectedImage.center.x, this.selectedImage.center.y)) : (this.selectedImage === this.images.bomb && (this.context.globalAlpha = 0.5), this.context.translate(this.pos.x, this.pos.y), this.context.drawImage(this.selectedImage.image.data, this.selectedImage.center.x + this.selectedImage.offset.x, this.selectedImage.center.y + this.selectedImage.offset.y), this.context.globalAlpha = 1), this.context.restore());
	  },
	  getSnapPosition: function () {
		return {
		  x: this.snapPosition.x,
		  y: this.snapPosition.y,
		  a: this.snapPosition.a
		};
	  },
	  setCursorImage: function (b) {
		this.usingImage = b;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-bomb").requires("impact.entity").defines(function () {
	EntityPlayBomb = ig.Entity.extend({
	  name: "bomb",
	  attachedTo: null,
	  animSheet: new ig.AnimationSheet("media/graphics/game/bomb.png", 60, 26),
	  image: new ig.Image("media/graphics/game/pointer-bomb.png"),
	  sprite: {
		circle: new ig.AnimationSheet("media/graphics/game/sprite-bomb-signal.png", 106, 106),
		explosion: new ig.AnimationSheet("media/graphics/game/sprite-bomb-explosion.png", 255, 245)
	  },
	  type: ig.Entity.TYPE.A,
	  angle: 0,
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  scale: {
		x: 0,
		y: 0
	  },
	  attachPos: {
		x: 0,
		y: 0
	  },
	  exploded: !1,
	  animating: !1,
	  receivingSignal: !1,
	  DURATION_OF_SPAWN_ANIMATION: 0.5,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.context = ig.system.context;
		this.addAnim("inactive", 1, [2], !0);
		this.addAnim("active", 1, [0, 1]);
		this.anims.circle = new ig.Animation(this.sprite.circle, 0.2, [3, 2, 1, 0, 4]);
		this.anims.explosion = new ig.Animation(this.sprite.explosion, 0.075, [0, 1, 2, 3, 4, 5, 6, 7], !0);
		this.size.x = this.currentAnim.sheet.width;
		this.size.y = this.currentAnim.sheet.width;
		this.offset.y = -(this.size.y - this.currentAnim.sheet.height) / 2;
		this.pos.x -= this.size.x / 2;
		this.pos.y -= this.size.y / 2;
		this.currentAnim.angle = this.angle;
		this.attachPos.x = this.pos.x - this.attachedTo.pos.x;
		this.attachPos.y = this.pos.y - this.attachedTo.pos.y;
		this.show();
		ig.game.sortEntitiesDeferred();
		ig.game.onBombAdded();
	  },
	  update: function () {
		this.parent();
		this.updatePosition();
		this.updateExplosion();
		this.checkSelfExplode();
	  },
	  updatePosition: function () {
		this.pos.x = this.attachedTo.pos.x + this.attachPos.x;
		this.pos.y = this.attachedTo.pos.y + this.attachPos.y;
		this.currentAnim.angle = this.angle + this.attachedTo.angle;
	  },
	  updateExplosion: function () {
		this.receivingSignal ? (2 === this.anims.explosion.tile ? this.explode() : 7 === this.anims.explosion.tile && this.kill(), this.anims.explosion.update()) : this.hovered && !ig.game.isPlantingMode() && this.anims.circle.update();
	  },
	  checkSelfExplode: function () {
		(this.attachedTo._killed || this.isOut()) && !this.exploded && !this.receivingSignal && this.preExplode();
	  },
	  isOut: function () {
		return this.pos.y + Math.sin(this.angle + this.attachedTo.angle) * (this.size.y / 2) > ig.system.height;
	  },
	  draw: function () {
		this.parent();
		this.animating && this.drawSpawnAnimation();
		this.drawExplosion();
	  },
	  drawSpawnAnimation: function () {
		this.context.save();
		this.context.translate(this.pos.x + this.size.x / 2, this.pos.y + this.size.y / 2);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.rotate(this.angle);
		this.context.drawImage(this.image.data, -this.image.width / 2, -this.image.height / 2);
		this.context.restore();
	  },
	  drawExplosion: function () {
		this.receivingSignal ? this.anims.explosion.draw(this.pos.x + (this.size.x - this.anims.explosion.sheet.width) / 2, this.pos.y + (this.size.y - this.anims.explosion.sheet.height) / 2) : this.hovered && !ig.game.isPlantingMode() && this.anims.circle.draw(this.pos.x + (this.size.x - this.anims.circle.sheet.width) / 2, this.pos.y + (this.size.y - this.anims.circle.sheet.height) / 2);
	  },
	  clicked: function () {
		!this.animating && !this.receivingSignal && (ig.game.isPlantingMode() ? this.hide() : this.preExplode());
	  },
	  over: function () {
		this.hovered || (this.hovered = !0, this.anims.circle.rewind());
	  },
	  leave: function () {
		this.hovered = !1;
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  getLength: function (b, c) {
		return Math.sqrt(b * b + c * c);
	  },
	  preExplode: function () {
		this.hovered = !1;
		this.receivingSignal = !0;
		this.anims.explosion.rewind();
		this.currentAnim = this.anims.inactive;
	  },
	  explode: function () {
		if (!this.exploded) {
		  var b = Math.floor(4 * Math.random()) + 1;
		  ig.game.playSound("explosion-" + b);
		  ig.game.explodedBomb++;
		  b = this.getCenter();
		  this.attachedTo.onBombExplode(b, this.size.x / 2);
		  this.bridge.onBombExplode(b);
		  this.exploded = !0;
		  this.explodeOtherBomb();
		}
	  },
	  explodeOtherBomb: function () {
		for (var b = ig.game.getEntitiesByType(EntityPlayBomb), c = 0; c < b.length; c++) {
		  var d = b[c];
		  if (d.id !== this.id) {
			var e = d.getCenter(),
			  f = this.getCenter();
			this.getLength(e.x - f.x, e.y - f.y) < ig.game.EXPLOSION_DISTANCE && d.preExplode();
		  }
		}
	  },
	  show: function () {
		ig.game.playSound("click");
		this.animating = !0;
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, this.DURATION_OF_SPAWN_ANIMATION, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShowed.bind(this)
		}).start();
	  },
	  onShowed: function () {
		this.animating = !1;
		this.currentAnim = this.anims.active;
	  },
	  hide: function () {
		ig.game.playSound("release");
		ig.game.onBombRemoved();
		this.currentAnim = this.anims.inactive;
		this.animating = !0;
		this.tween({
		  scale: {
			x: 0,
			y: 0
		  }
		}, this.DURATION_OF_SPAWN_ANIMATION, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.kill();
		this.animating = !1;
	  },
	  kill: function () {
		this.parent();
	  },
	  updateAttachTarget: function () {
		if (!this.receivingSignal) {
		  var b = this.getCenter(),
			b = new Box2D.Common.Math.b2Vec2(b.x * Box2D.SCALE, b.y * Box2D.SCALE);
		  ig.world.QueryPoint(this.onAttachTargetFound.bind(this), b);
		}
	  },
	  onAttachTargetFound: function (b) {
		var c = b.GetBody().GetUserData();
		c && c.isBridgePolygon && (this.attachedTo = b.GetBody().GetUserData(), this.attachPos.x = this.pos.x - this.attachedTo.pos.x, this.attachPos.y = this.pos.y - this.attachedTo.pos.y, this.attachedTo.addBomb(this));
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-bridge-part").requires("plugins.box2d.entity").defines(function () {
	EntityPlayBridgePart = ig.Entity.extend({
	  bridge: null,
	  shapes: [],
	  polygons: [],
	  lands: [],
	  joints: [],
	  wallJoints: [],
	  pointer: null,
	  area: 0,
	  polygonNumber: 0,
	  polygonCreated: 0,
	  _initJointsFlag: !1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.jointDef = new Box2D.Dynamics.Joints.b2WeldJointDef(), this.createShape());
	  },
	  createShape: function () {
		for (var b = this.polygonCreated = 0; b < this.shapes.length; b++) {
		  var c = ig.game.spawnEntity(EntityPlayBridgePolygon, 0, 0, {
			bridge: this.bridge,
			bridgePart: this,
			shape: this.shapes[b],
			isExplosionFragment: !1,
			pointer: this.pointer,
			zIndex: this.zIndex
		  });
		  this.polygons.push(c);
		}
	  },
	  onPolygonCreated: function () {
		this.polygonCreated++;
		this.polygonCreated === this.shapes.length && (this._initJointsFlag = !0);
	  },
	  createJoints: function () {
		for (var b = 0; b < this.polygons.length; b++) this.polygons[b].initJoints();
	  },
	  createJoint: function (b, c, d) {
		this.jointDef.Initialize(b, c, d);
		return ig.world.CreateJoint(this.jointDef);
	  },
	  createPolygonFragment: function (b, c, d, e, f) {
		b = ig.game.spawnEntity(EntityPlayBridgePolygon, 0, 0, {
		  bridge: this.bridge,
		  bridgePart: this,
		  shape: b,
		  isExplosionFragment: !0,
		  pointer: this.pointer,
		  explosionCenter: d,
		  area: e,
		  inheritAnchor: f,
		  zIndex: this.zIndex,
		  original: c
		});
		this.bridge.addFragment(b);
	  },
	  removeInRadiusJoints: function (b, c) {
		ig.world.GetJointCount();
		for (var d = ig.world.GetJointList(), e = [], f, j; d;) f = d.GetAnchorA().Copy(), f.Multiply(1 / Box2D.SCALE), j = f.x - b.x, f = f.y - b.y, j = this.getLength(j, f), j <= c && e.push(d), d = d.GetNext();
		for (; e.length;) ig.world.DestroyJoint(e.pop());
	  },
	  update: function () {
		this.parent();
		this._initJointsFlag && this.polygons.length === this.shapes.length && (this.createJoints(), this.bridge.onBridgePartCompleted(), this._initJointsFlag = !1);
	  },
	  getLength: function (b, c) {
		return Math.sqrt(b * b + c * c);
	  },
	  hasPolygon: function (b) {
		for (var c = 0; c < this.polygons.length; c++) if (this.polygons[c].id === b) return !0;
		return !1;
	  },
	  isTopSidePolygon: function (b) {
		for (var c = this.lands.left.igPos.y, d = 0; d < b.length; d++) if (Math.round(b[d].y) < c) return !0;
		return !1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-bridge").requires("impact.entity", "game.entities.play-bridge-part").defines(function () {
	EntityPlayBridge = ig.Entity.extend({
	  name: "bridge",
	  parts: [],
	  pointer: null,
	  lands: {},
	  fragments: [],
	  ropes: [],
	  bridgePartCompleted: 0,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		for (b = 0; b < this.shapes.length; b++) c = ig.game.spawnEntity(EntityPlayBridgePart, 0, 0, {
		  bridge: this,
		  shapes: this.shapes[b],
		  lands: this.lands,
		  pointer: this.pointer,
		  zIndex: this.zIndex
		}), this.parts.push(c);
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
	  },
	  onBridgePartCompleted: function () {
		this.bridgePartCompleted++;
		this.bridgePartCompleted === this.shapes.length && (this.spawnRopes(), this.manager.onBridgeCompleted());
	  },
	  spawnRopes: function () {
		for (var b = 0; b < this.ropes.length; b++) {
		  var c = this.ropes[b];
		  ig.game.spawnEntity(EntityPlayRope, c.start.x, c.start.y, {
			start: c.start,
			end: c.end
		  });
		}
	  },
	  onBombExplode: function (b) {
		this.manager.onBombExplode(b);
	  },
	  addFragment: function (b) {
		this.fragments.push(b);
		this.removeKilledFragments();
	  },
	  removeKilledFragments: function () {
		for (var b = [], c = 0; c < this.fragments.length; c++) {
		  var d = this.fragments[c];
		  d._killed || b.push(d);
		}
		this.fragments = b;
	  },
	  onPolygonKilled: function () {
		this.manager.onPolygonKilled();
	  },
	  hasAllFragmentStopped: function () {
		var b = !0;
		this.removeKilledFragments();
		for (var c = 0; c < this.fragments.length; c++) {
		  var d = this.fragments[c].body.GetLinearVelocity();
		  0 < Math.sqrt(d.x * d.x + d.y * d.y) && (b = !1);
		}
		return b;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-bridge-polygon").requires("plugins.box2d.entity").defines(function () {
	EntityPlayBridgePolygon = ig.Box2DEntity.extend({
	  name: "bridge-polygon",
	  bridge: null,
	  bridgePart: null,
	  isBridgePolygon: !0,
	  box2dType: 0,
	  dynamicType: 0,
	  density: 1,
	  friction: 1,
	  restitution: 0,
	  angle: 0,
	  gravityFactor: 0,
	  size: {
		x: 16,
		y: 16
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  anchors: {},
	  pointer: null,
	  explosives: [],
	  joints: [],
	  jointsAnchor: [],
	  inheritAnchor: [],
	  image: new ig.Image("media/graphics/game/beam-concrete.png"),
	  tiles: {},
	  shape: [],
	  localVertices: [],
	  worldVertices: [],
	  texture: {},
	  isExplosionFragment: !1,
	  explosionCenter: null,
	  bombs: [],
	  ropes: [],
	  original: null,
	  findingFixture: !1,
	  MINIMUM_FRAGMENT_AREA: 0.5,
	  MINIMUM_AREA_TO_WELD: 10,
	  JOINT_RADIUS: 10,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.jointDef = new Box2D.Dynamics.Joints.b2WeldJointDef(), this.centroid = this.getCentroid(this.shape), this.topSide = this.bridgePart.isTopSidePolygon(this.shape), this.initBox2DVertices(this.shape, this.centroid), this.pos = ig.copy(this.centroid), this._createBody(), this.isExplosionFragment && (this.initInheritJoints(), this.initExplosionVelocity(), this.updateBombs()), this.initArea(), this.initTexture(), this.initFilter(), ig.game.sortEntitiesDeferred());
	  },
	  createBody: function () {},
	  _createBody: function () {
		var b = new Box2D.Dynamics.b2BodyDef();
		b.position = new Box2D.Common.Math.b2Vec2(this.pos.x * Box2D.SCALE, this.pos.y * Box2D.SCALE);
		this.previousBodyPosition = {
		  x: b.position.x,
		  y: b.position.y
		};
		this.pos.x -= this.size.x / 2;
		this.pos.y -= this.size.y / 2;
		this.angle && (b.angle = this.angle);
		this.previousBodyAngle = b.angle;
		b.type = Box2D.Dynamics.b2Body.b2_dynamicBody;
		this.body = ig.world.CreateBody(b);
		this.body.entity = this;
		b = new Box2D.Dynamics.b2FixtureDef();
		b.shape = new Box2D.Collision.Shapes.b2PolygonShape();
		b.shape.SetAsVector(this.localVertices, this.localVertices.length);
		b.userData = {
		  id: this.id + "-" + i,
		  angle: this.textureAngle
		};
		b.density = this.density;
		b.friction = this.friction;
		b.restitution = this.restitution;
		this.fixture = this.body.CreateFixture(b);
		this.body.SetUserData(this);
		this.vertices = ig.copy(this.body.GetFixtureList().GetShape().GetVertices());
		this.bridgePart.onPolygonCreated();
	  },
	  initJoints: function () {
		for (var b, c = 0; c < this.worldVertices.length; c++) b = this.worldVertices[c], this.workingVertice = new Box2D.Common.Math.b2Vec2(b.x, b.y), this.queryPointForJoint();
	  },
	  initInheritJoints: function () {
		for (var b, c, d = 0; d < this.inheritAnchor.length; d++) anchor = this.inheritAnchor[d], b = anchor.x / Box2D.SCALE, c = anchor.y / Box2D.SCALE, b -= this.explosionCenter.x, c -= this.explosionCenter.y, c = Math.sqrt(b * b + c * c), c > ig.game.EXPLOSION_DISTANCE && this.area > this.MINIMUM_AREA_TO_WELD && this.queryPointForMe(anchor);
	  },
	  initFilter: function () {
		var b = new Box2D.Dynamics.b2FilterData();
		this.isExplosionFragment && 0 === this.joints.length ? (b.categoryBits = ig.game.CATEGORY_BITS.FRAGMENT, b.maskBits = ig.game.CATEGORY_BITS.BRIDGE | ig.game.CATEGORY_BITS.BRIDGE_TOP | ig.game.CATEGORY_BITS.FRAGMENT | ig.game.CATEGORY_BITS.ROPE | ig.game.CATEGORY_BITS.LAND) : this.topSide ? (b.categoryBits = ig.game.CATEGORY_BITS.BRIDGE_TOP, b.maskBits = ig.game.CATEGORY_BITS.BRIDGE | ig.game.CATEGORY_BITS.FRAGMENT | ig.game.CATEGORY_BITS.ROPE | ig.game.CATEGORY_BITS.LAND) : (b.categoryBits = ig.game.CATEGORY_BITS.BRIDGE, b.maskBits = ig.game.CATEGORY_BITS.FRAGMENT | ig.game.CATEGORY_BITS.ENEMY | ig.game.CATEGORY_BITS.ROPE | ig.game.CATEGORY_BITS.LAND);
		this.fixture.SetFilterData(b);
		ig.game.sortEntitiesDeferred();
	  },
	  initArea: function () {
		this.area = this.getArea(this.shape);
		this.isExplosionFragment || ig.game.addArea(this.area);
	  },
	  queryPointForMe: function (b) {
		this.workingVertice = new Box2D.Common.Math.b2Vec2(b.x, b.y);
		for (b = 0; b < 2 * Math.PI;) x = this.workingVertice.x + this.JOINT_RADIUS * Box2D.SCALE * Math.cos(b), y = this.workingVertice.y + this.JOINT_RADIUS * Box2D.SCALE * Math.sin(b), point = new Box2D.Common.Math.b2Vec2(x, y), ig.world.QueryPoint(this.createJointIfTouchMe.bind(this), point), b += Math.PI / 4;
	  },
	  createJointIfTouchMe: function (b) {
		(b = b.GetBody().GetUserData()) && this.id === b.id && this.queryPointForJoint();
	  },
	  queryPointForJoint: function () {
		for (var b = 0; b < 2 * Math.PI;) x = this.workingVertice.x + this.JOINT_RADIUS * Box2D.SCALE * Math.cos(b), y = this.workingVertice.y + this.JOINT_RADIUS * Box2D.SCALE * Math.sin(b), point = new Box2D.Common.Math.b2Vec2(x, y), ig.world.QueryPoint(this.createJoint.bind(this), point), b += Math.PI / 4;
	  },
	  createJoint: function (b) {
		if (b = b.GetBody().GetUserData()) {
		  var c = b.isWall ? !0 : !1;
		  if (b.isBridgePolygon && this.id !== b.id && this.bridgePart.id === b.bridgePart.id || c) if (c = this.workingVertice.Copy(), this.isNewJointAnchor(c)) {
			var d = this.bridgePart.createJoint(this.body, b.body, c);
			this.addJointList(d, c);
			b.addJointList(d, c);
		  }
		}
	  },
	  addJointList: function (b, c) {
		this.jointsAnchor.push(c);
		this.joints.push(b);
	  },
	  addAttachedPolygon: function (b) {
		for (var c = !1, d = 0; d < this.attachedPolygon.length; d++) this.attachedPolygon[d].id === b.id && (c = !0);
		c || this.attachedPolygon.push(b);
	  },
	  isNewJointAnchor: function (b) {
		for (var c = 0; c < this.jointsAnchor.length; c++) {
		  var d = this.jointsAnchor[c];
		  if (d.x === b.x && d.y === b.y) return !1;
		}
		return !0;
	  },
	  initExplosionVelocity: function () {
		var b = Math.atan2(this.centroid.y - this.explosionCenter.y, this.centroid.x - this.explosionCenter.x),
		  c = Math.cos(b) * ig.game.EXPLOSION_VELOCITY,
		  b = Math.sin(b) * ig.game.EXPLOSION_VELOCITY;
		this.body.ApplyForce(new Box2D.Common.Math.b2Vec2(c, b), this.body.GetWorldCenter());
	  },
	  initTexture: function () {
		var b = this.getLongestLine();
		this.texture.number = Math.ceil(b / this.image.width) + 1;
		this.texture.width = this.texture.number * this.image.width;
		this.texture.start = {};
		this.texture.start.x = -this.texture.width / 2;
		this.texture.start.y = -this.image.height / 2;
		this.texture.translate = {};
		this.texture.translate.x = this.centroid.x - this.pos.x + this.size.x / 2;
		this.texture.translate.y = this.centroid.y - this.pos.y + this.size.y / 2;
		this.texture.vertices = [];
		for (b = 0; b < this.shape.length; b++) {
		  var c = this.shape[b];
		  this.texture.vertices.push({
			x: c.x - this.centroid.x,
			y: c.y - this.centroid.y
		  });
		}
	  },
	  getCentroid: function () {
		for (var b = ig.copy(this.shape), c = 0, d = 0, e = 0, f, j, n = 0; n < b.length - 1; n++) f = b[n], j = b[n + 1], c += (f.x + j.x) * (f.x * j.y - j.x * f.y), d += (f.y + j.y) * (f.x * j.y - j.x * f.y), e += (f.x * j.y - j.x * f.y) / 2;
		f = b[b.length - 1];
		j = b[0];
		c += (f.x + j.x) * (f.x * j.y - j.x * f.y);
		d += (f.y + j.y) * (f.x * j.y - j.x * f.y);
		e += (f.x * j.y - j.x * f.y) / 2;
		return {
		  x: c / (6 * e),
		  y: d / (6 * e)
		};
	  },
	  initBox2DVertices: function () {
		for (var b = this.shape, c = this.centroid, d = 0; d < b.length; d++) {
		  var e = b[d],
			f = {
			  x: Math.round(100 * e.x * Box2D.SCALE) / 100,
			  y: Math.round(100 * e.y * Box2D.SCALE) / 100
			};
		  this.worldVertices.push(f);
		  this.localVertices.push({
			x: (e.x - c.x) * Box2D.SCALE,
			y: (e.y - c.y) * Box2D.SCALE
		  });
		}
	  },
	  getLongestLine: function () {
		for (var b = this.shape[this.shape.length - 1], c = this.shape[0], d = c.x - b.x, b = c.y - b.y, e = this.getLength(d, b), f = this.getAngle(d, b), j = 0; j < this.shape.length - 1; j++) b = this.shape[j], c = this.shape[j + 1], d = c.x - b.x, b = c.y - b.y, c = this.getLength(d, b), c > e && (e = c, f = this.getAngle(d, b));
		f > Math.PI / 2 ? f -= Math.PI : f < -Math.PI / 2 && (f += Math.PI);
		this.textureAngle = f;
		return e;
	  },
	  getAngle: function (b, c) {
		return Math.atan2(c, b);
	  },
	  getLength: function (b, c) {
		return Math.sqrt(b * b + c * c);
	  },
	  onBox2DClicked: function () {},
	  onBox2DClickReleased: function () {
		if (ig.game.isPlantingMode() && 0 < ig.game.availableBomb) {
		  var b = this.pointer.getSnapPosition(),
			b = ig.game.spawnEntity(EntityPlayBomb, b.x, b.y, {
			  bridge: this.bridge,
			  attachedTo: this,
			  angle: b.a,
			  zIndex: this.zIndex + 1,
			  pointer: this.pointer
			});
		  this.addBomb(b);
		}
	  },
	  onBox2DClickReleasedOutside: function () {},
	  getSnapPositionOn: function (b, c, d) {
		var e = b.GetBody();
		b = b.GetShape();
		e = e.GetWorldPoint(b.m_centroid).Copy();
		e.x /= Box2D.SCALE;
		e.y /= Box2D.SCALE;
		c -= e.x;
		var f = d - e.y;
		d = Math.sqrt(c * c + f * f);
		b = this.textureAngle;
		c = b - Math.atan2(f, c);
		d *= Math.cos(c);
		c = e.x + Math.round(Math.cos(b) * d);
		d = e.y + Math.round(Math.sin(b) * d);
		return {
		  x: c,
		  y: d,
		  a: b
		};
	  },
	  draw: function () {
		this.parent();
		this.drawTexture();
	  },
	  drawTexture: function () {
		this.context.save();
		this.context.translate(this.pos.x + this.size.x / 2, this.pos.y + this.size.y / 2);
		this.context.rotate(this.angle);
		this.context.beginPath();
		var b = this.texture.vertices;
		this.context.moveTo(b[0].x, b[0].y);
		for (var c = 1; c < b.length; c++) this.context.lineTo(b[c].x, b[c].y);
		this.context.lineTo(b[b.length - 1].x, b[b.length - 1].y);
		this.context.clip();
		this.context.closePath();
		this.context.rotate(this.textureAngle);
		x = this.texture.start.x;
		y = this.texture.start.y;
		for (b = 0; b < this.texture.number; b++) this.context.drawImage(this.image.data, x, y), x += this.image.width;
		this.context.restore();
	  },
	  onBombExplode: function (b, c) {
		ig.game.processingExplosion = !0;
		this.explosionCenter = ig.copy(b);
		this.bridgePart.removeInRadiusJoints(b, ig.game.EXPLOSION_DISTANCE);
		var d = b.x + Math.cos(this.textureAngle) * c,
		  e = b.y + Math.sin(this.textureAngle) * c;
		this.explodeAtPoint(new Box2D.Common.Math.b2Vec2(d, e));
		d = b.x - Math.cos(this.textureAngle) * c;
		e = b.y - Math.sin(this.textureAngle) * c;
		this.explodeAtPoint(new Box2D.Common.Math.b2Vec2(d, e));
		d = b.x;
		e = b.y;
		this.explodeAtPoint(new Box2D.Common.Math.b2Vec2(d, e));
	  },
	  explodeAtPoint: function (b) {
		for (var c = Math.PI / (ig.game.EXPLOSION_SLICE + 1), d = this.textureAngle + c, e = 0; e < ig.game.EXPLOSION_SLICE; e++) {
		  var f = b.x * Box2D.SCALE + Math.cos(d) * ig.game.EXPLOSION_DISTANCE * Box2D.SCALE,
			j = b.y * Box2D.SCALE + Math.sin(d) * ig.game.EXPLOSION_DISTANCE * Box2D.SCALE,
			n = new Box2D.Common.Math.b2Vec2(f, j),
			f = b.x * Box2D.SCALE - Math.cos(d) * ig.game.EXPLOSION_DISTANCE * Box2D.SCALE,
			j = b.y * Box2D.SCALE - Math.sin(d) * ig.game.EXPLOSION_DISTANCE * Box2D.SCALE,
			f = new Box2D.Common.Math.b2Vec2(f, j);
		  this.firstEntryPoints = {};
		  ig.world.RayCast(this.onRayCasted.bind(this), n, f);
		  ig.world.RayCast(this.onRayCasted.bind(this), f, n);
		  d += c;
		}
		ig.game.processingExplosion = !1;
	  },
	  onRayCasted: function (b, c) {
		var d = b.GetBody().GetUserData();
		if (d) if (this.firstEntryPoints.hasOwnProperty(d.id)) {
		  if (d.isBridgePolygon) {
			var e = this.firstEntryPoints[d.id],
			  f = c.Copy();
			(Math.round(e.x) !== Math.round(f.x) || Math.round(e.y) !== Math.round(f.y)) && d.splitBody(e, f, this.explosionCenter);
		  }
		} else this.firstEntryPoints[d.id] = c.Copy();
	  },
	  splitBody: function (b, c, d) {
		this.explosionCenter = d;
		var e = this.fixture.GetShape();
		d = e.GetVertices();
		e.GetVertexCount();
		var e = [],
		  f = [],
		  j = 0;
		new Box2D.Collision.Shapes.b2PolygonShape();
		Box2D.Dynamics.b2Body();
		b = this.body.GetLocalPoint(b);
		c = this.body.GetLocalPoint(c);
		e.push(b, c);
		f.push(b, c);
		for (j = 0; j < d.length; j++) {
		  var n = d[j];
		  0 < this.determinant(b.x, b.y, c.x, c.y, n.x, n.y) ? e.push(n) : f.push(n);
		}
		e = this.arrangeClockwise(e);
		f = this.arrangeClockwise(f);
		ig.world.DestroyBody(this.body);
		this.kill();
		j = this.getArea(e);
		j >= this.MINIMUM_FRAGMENT_AREA && (e = this.convertToImpactPoint(e), e = this.removeDuplicateVertice(e), this.bridgePart.createPolygonFragment(e, this, this.explosionCenter, j, this.jointsAnchor));
		j = this.getArea(f);
		j >= this.MINIMUM_FRAGMENT_AREA && (f = this.convertToImpactPoint(f), f = this.removeDuplicateVertice(f), this.bridgePart.createPolygonFragment(f, this, this.explosionCenter, j, this.jointsAnchor));
	  },
	  determinant: function (b, c, d, e, f, j) {
		return b * e + d * j + f * c - c * d - e * f - j * b;
	  },
	  arrangeClockwise: function (b) {
		var c,
		  d,
		  e = b.length,
		  f = 1,
		  j = e - 1,
		  n,
		  m,
		  g = Array(e);
		b.sort(this.ascendingX.bind(this));
		g[0] = b[0];
		n = b[0];
		m = b[e - 1];
		for (var s = 1; s < e - 1; s++) c = b[s], d = this.determinant(n.x, n.y, m.x, m.y, c.x, c.y), 0 > d ? (g[f] = c, f++) : (g[j] = c, j--);
		g[f] = b[e - 1];
		return g;
	  },
	  ascendingX: function (b, c) {
		return b.x > c.x ? 1 : b.x < c.x ? -1 : 0;
	  },
	  convertToImpactPoint: function (b) {
		for (var c = [], d = 0; d < b.length; d++) {
		  var e = this.body.GetWorldPoint(b[d]);
		  c[d] = new Box2D.Common.Math.b2Vec2(e.x / Box2D.SCALE, e.y / Box2D.SCALE);
		}
		return c;
	  },
	  getArea: function (b) {
		for (var c = b.length, d = c - 1, e = 0, f = 0, j, n = 0; n < c; n++) d = b[d], j = b[n], e += d.x * j.y, f += d.y * j.x, d = n;
		return (e - f) / 2;
	  },
	  removeDuplicateVertice: function (b) {
		for (var c = [], d, e, f, j = 0; j < b.length; j++) {
		  d = b[j];
		  f = !0;
		  for (var n = j + 1; n < b.length; n++) e = b[n], d.x === e.x && d.y === e.y && (f = !1);
		  f && c.push(d);
		}
		return c;
	  },
	  addBomb: function (b) {
		this.bombs.push(b);
	  },
	  updateBombs: function () {
		for (var b = 0; b < this.original.bombs.length; b++) this.original.bombs[b].updateAttachTarget();
	  },
	  addRopeFixture: function (b) {
		this.ropes.push(b);
	  },
	  kill: function () {
		this.parent();
		for (var b = 0; b < this.ropes.length; b++) this.ropes[b].GetBody().entity.findNewPolygon(this.ropes[b]);
	  },
	  update: function () {
		this.parent();
		this.checkOutframe();
	  },
	  checkOutframe: function () {
		var b = this.body.GetPosition().Copy();
		b.Multiply(1 / Box2D.SCALE);
		if (b.x < 1.5 * -ig.system.width || b.x > 1.5 * ig.system.width || b.y > 1.5 * ig.system.height) this.kill(), this.bridge.onPolygonKilled(), ig.game.addRemovedArea(this.area);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-rope").requires("plugins.box2d.entity").defines(function () {
	EntityPlayRope = ig.Entity.extend({
	  density: 100,
	  friction: 1,
	  restitution: 0,
	  start: {
		x: 0,
		y: 0
	  },
	  end: {
		x: 0,
		y: 0
	  },
	  box: {
		start: null,
		end: null
	  },
	  joint: {
		start: null,
		end: null
	  },
	  fragment: {
		start: null,
		end: null
	  },
	  length: 0,
	  angle: 0,
	  boxNumber: 0,
	  boxes: [],
	  fixtures: [],
	  image: new ig.Image("media/graphics/game/rope-box.png"),
	  drawPos: {
		x: 0,
		y: 0
	  },
	  BOX_SIZE: {
		x: 10,
		y: 5
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.drawPos.x = -this.image.width / 2;
		this.drawPos.y = -this.image.height / 2;
		this.jointDef = new Box2D.Dynamics.Joints.b2RevoluteJointDef();
		this.initBoxes();
		this._createBody();
		this.initJoints();
	  },
	  initBoxes: function () {
		var b = this.end.x - this.start.x,
		  c = this.end.y - this.start.y;
		this.length = this.getLength(b, c);
		this.angle = this.getAngle(b, c);
		this.boxNumber = Math.ceil(this.length / this.BOX_SIZE.x);
	  },
	  createBody: function () {},
	  _createBody: function () {
		for (var b = this.BOX_SIZE.x * Math.cos(this.angle), c = this.BOX_SIZE.x * Math.sin(this.angle), d = this.start.x, e = this.start.y, f = 0; f < this.boxNumber; f++) {
		  var j = new Box2D.Dynamics.b2BodyDef();
		  j.position = new Box2D.Common.Math.b2Vec2(d * Box2D.SCALE, e * Box2D.SCALE);
		  this.previousBodyPosition = {
			x: j.position.x,
			y: j.position.y
		  };
		  j.angle = this.angle;
		  this.previousBodyAngle = j.angle;
		  j.type = Box2D.Dynamics.b2Body.b2_dynamicBody;
		  var j = ig.world.CreateBody(j),
			n = new Box2D.Dynamics.b2FixtureDef();
		  n.shape = new Box2D.Collision.Shapes.b2PolygonShape();
		  n.shape.SetAsBox(this.BOX_SIZE.x / 2 * Box2D.SCALE, this.BOX_SIZE.y / 2 * Box2D.SCALE);
		  n.density = this.density;
		  n.friction = this.friction;
		  n.restitution = this.restitution;
		  var n = j.CreateFixture(n),
			m = new Box2D.Dynamics.b2FilterData();
		  m.categoryBits = ig.game.CATEGORY_BITS.ROPE;
		  m.maskBits = ig.game.CATEGORY_BITS.BRIDGE | ig.game.CATEGORY_BITS.BRIDGE_TOP | ig.game.CATEGORY_BITS.FRAGMENT;
		  n.SetFilterData(m);
		  d += b;
		  e += c;
		  if (0 === f || f === this.boxNumber - 1) j.entity = this, n.isRope = !0, n._position = 0 === f ? "start" : "end", n.hasJoint = !1;
		  this.fixtures.push(n);
		  this.boxes.push(j);
		  0 < f && (this.jointDef.bodyA = this.boxes[f - 1], this.jointDef.bodyB = this.boxes[f], this.jointDef.localAnchorA.x = this.BOX_SIZE.x / 2 * Box2D.SCALE, this.jointDef.localAnchorB.x = -this.BOX_SIZE.x / 2 * Box2D.SCALE, this.jointDef.collideConnected = !1, this.jointDef.enableLimit = !0, this.jointDef.lowerAngle = 0, this.jointDef.upperAngle = 0, ig.world.CreateJoint(this.jointDef));
		}
	  },
	  initJoints: function () {
		if (this.boxes.length) {
		  this.box.start = this.boxes[0];
		  this.box.end = this.boxes[this.boxNumber - 1];
		  for (var b in this.box) {
			var c = this.box[b].GetFixtureList().GetAABB();
			ig.world.QueryAABB(this.createTipJoint.bind(this), c);
		  }
		}
	  },
	  createTipJoint: function (b) {
		b.GetBody().GetUserData();
	  },
	  draw: function () {
		for (var b = 0; b < this.boxes.length; b++) {
		  var c = this.boxes[b],
			d = c.GetPosition(),
			c = c.GetAngle();
		  this.context.save();
		  this.context.translate(d.x / Box2D.SCALE, d.y / Box2D.SCALE);
		  this.context.rotate(c);
		  this.context.drawImage(this.image.data, this.drawPos.x, this.drawPos.y);
		  this.context.restore();
		}
	  },
	  getLength: function (b, c) {
		return Math.sqrt(b * b + c * c);
	  },
	  getAngle: function (b, c) {
		return Math.atan2(c, b);
	  },
	  beginContact: function (b, c) {
		if (b && b.isBridgePolygon) {
		  var d = c.GetFixtureA(),
			e = c.GetFixtureB(),
			f = d.isRope ? d : e,
			d = d.isRope ? e : d;
		  f.hasJoint || (this.jointDef.bodyA = f.GetBody(), this.jointDef.bodyB = d.GetBody(), this.jointDef.localAnchorA = f.GetBody().GetLocalCenter(), this.jointDef.localAnchorB = d.GetBody().GetLocalPoint(f.GetBody().GetWorldCenter()), this.jointDef.collideConnected = !1, this.jointDef.enableLimit = !1, d = ig.world.CreateJoint(this.jointDef), f.hasJoint = !0, b.addRopeFixture(f), this.joint[f._position] = d);
		}
	  },
	  endContact: function () {},
	  postSolve: function () {},
	  preSolve: function () {},
	  findNewPolygon: function (b) {
		b.hasJoint = !1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-text-level").requires("impact.entity").defines(function () {
	EntityPlayTextLevel = ig.Entity.extend({
	  manager: null,
	  font: "sqb",
	  fontSize: 50,
	  strokeSize: 18,
	  visible: !1,
	  scale: {
		x: 1,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  text: "",
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initText());
	  },
	  initText: function () {
		this.text = _STRINGS.Game.Level + " " + ig.game.padNumber(ig.game.level, 2);
		this.context.save();
		this.context.font = this.fontSize + "px " + this.font;
		this.size.x = this.context.measureText(this.text).width;
		this.size.y = this.fontSize;
		this.pos.x -= this.size.x / 2;
		this.pos.y -= this.size.y / 2;
		this.translate.x = this.pos.x + this.size.x / 2;
		this.translate.y = this.pos.y + this.size.y / 2;
		this.context.restore();
	  },
	  draw: function () {
		this.parent();
		this.visible && (this.context.save(), this.context.translate(this.translate.x, this.translate.y), this.context.scale(this.scale.x, this.scale.y), this.context.textAlign = "center", this.context.textBaseline = "middle", this.context.font = this.fontSize + "px " + this.font, this.context.strokeStyle = "#333b15", this.context.lineWidth = this.strokeSize, this.context.lineJoin = "round", this.context.strokeText(this.text, 0, 0), this.context.translate(0, 3), this.context.fillStyle = "#c3493c", this.context.fillText(this.text, 0, 0), this.context.translate(0, -3), this.context.fillStyle = "#d6dbf0", this.context.fillText(this.text, 0, 0), this.context.translate(0, -3), this.context.fillStyle = "#FFFFFF", this.context.fillText(this.text, 0, 0), this.context.restore());
	  },
	  show: function () {
		this.visible = !0;
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.tween({
		  scale: {
			x: 1,
			y: 0
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.visible = !1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-text-bomb").requires("impact.entity").defines(function () {
	EntityPlayTextBomb = ig.Entity.extend({
	  manager: null,
	  font: "boo",
	  fontSize: 24,
	  visible: !1,
	  scale: {
		x: 1,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  translateValue: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  prefixWidth: 0,
	  maxValueWidth: 0,
	  text: "",
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initText());
	  },
	  initText: function () {
		this.context.save();
		this.context.font = this.fontSize + "px " + this.font;
		this.prefixWidth = this.context.measureText(_STRINGS.Game.BombPrefix + ": ").width;
		this.maxValueWidth = this.context.measureText(ig.game.availableBomb + _STRINGS.Game.BombSeparator + ig.game.availableBomb).width;
		this.size.x = this.prefixWidth + this.maxValueWidth;
		this.size.y = this.fontSize;
		this.pos.x -= this.size.x / 2;
		this.pos.y -= this.size.y / 2;
		this.translate.x = this.pos.x + this.prefixWidth / 2;
		this.translate.y = this.pos.y + this.size.y / 2;
		this.translateValue.x = (this.prefixWidth + this.maxValueWidth) / 2;
		this.translateValue.y = 0;
		this.context.restore();
	  },
	  draw: function () {
		this.parent();
		this.visible && this.drawText();
	  },
	  drawText: function () {
		this.context.save();
		this.context.translate(this.translate.x, this.translate.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.textAlign = "center";
		this.context.textBaseline = "middle";
		this.context.font = this.fontSize + "px " + this.font;
		this.context.fillStyle = "#000000";
		this.context.fillText(_STRINGS.Game.BombPrefix + ": ", 0, 0);
		this.context.translate(this.translateValue.x, this.translateValue.y);
		var b = ig.game.plantedBomb + _STRINGS.Game.BombSeparator + (ig.game.availableBomb + ig.game.plantedBomb);
		this.context.fillStyle = 0 < ig.game.availableBomb ? "#000000" : "#DD1111";
		this.context.fillText(b, 0, 0);
		this.context.restore();
	  },
	  show: function () {
		this.visible = !0;
		this.scale.x = 1;
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.manager.onTextShown(this.textId);
	  },
	  hide: function () {
		this.tween({
		  scale: {
			x: 0,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.visible = !1;
		this.scale.y = 0;
		this.manager.onTextHidden(this.textId);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-text-score").requires("impact.entity").defines(function () {
	EntityPlayTextScore = ig.Entity.extend({
	  manager: null,
	  font: "boo",
	  fontSize: 24,
	  visible: !1,
	  scale: {
		x: 1,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  translateValue: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  prefixWidth: 0,
	  maxValueWidth: 0,
	  text: "",
	  score: 0,
	  _tween: null,
	  updatingScore: !1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initText());
	  },
	  initText: function () {
		this.context.save();
		this.context.font = this.fontSize + "px " + this.font;
		this.prefixWidth = this.context.measureText(_STRINGS.Game.Score + ": ").width;
		this.maxValueWidth = this.context.measureText("100").width;
		this.size.x = this.prefixWidth + this.maxValueWidth;
		this.size.y = this.fontSize;
		this.pos.x -= this.size.x / 2;
		this.pos.y -= this.size.y / 2;
		this.translate.x = this.pos.x + this.prefixWidth / 2;
		this.translate.y = this.pos.y + this.size.y / 2;
		this.translateValue.x = (this.prefixWidth + this.maxValueWidth) / 2;
		this.translateValue.y = 0;
		this.context.restore();
	  },
	  update: function () {
		this.parent();
		!this.updatingScore && this.score !== ig.game.score.total && this.updateScore();
	  },
	  updateScore: function () {
		this._tween && this._tween.stop(!0);
		this.updatingScore = !0;
		this._tween = this.tween({
		  score: ig.game.score.total
		}, 1, {
		  easing: ig.Tween.Easing.Quadratic.EaseOut,
		  onComplete: this.onScoreUpdated.bind(this)
		});
		this._tween.start();
	  },
	  onScoreUpdated: function () {
		this.updatingScore = !1;
	  },
	  draw: function () {
		this.parent();
		this.visible && this.drawText();
	  },
	  drawText: function () {
		this.context.save();
		this.context.translate(this.translate.x, this.translate.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.textAlign = "center";
		this.context.textBaseline = "middle";
		this.context.font = this.fontSize + "px " + this.font;
		this.context.fillStyle = "#000000";
		this.context.fillText(_STRINGS.Game.Score + ": ", 0, 0);
		this.context.translate(this.translateValue.x, this.translateValue.y);
		this.context.fillStyle = "rgb(" + (255 - 255 * this.score / 100) + ", 0, 0)";
		this.context.fillText(Math.round(this.score), 0, 0);
		this.context.restore();
	  },
	  show: function () {
		this.visible = !0;
		this.scale.x = 1;
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.manager.onTextShown(this.textId);
	  },
	  hide: function () {
		this.tween({
		  scale: {
			x: 0,
			y: 0
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.visible = !1;
		this.scale.y = 0;
		this.manager.onTextHidden(this.textId);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.buttons.button-idle-hover-click").requires("game.entities.buttons.button").defines(function () {
	EntityButtonIdleHoverClick = EntityButton.extend({
	  name: "button",
	  collides: ig.Entity.COLLIDES.NEVER,
	  type: ig.Entity.TYPE.A,
	  size: new Vector2(48, 48),
	  staticZ: !1,
	  showZ: 0,
	  zIndex: 0,
	  imageName: "button",
	  image: null,
	  animSheet: null,
	  enabled: !1,
	  visible: !1,
	  autoShow: !1,
	  firstShow: !0,
	  startEnable: !0,
	  clip: {
		x: 0,
		y: 0
	  },
	  scale: {
		x: 0,
		y: 0
	  },
	  landscapeTile: !0,
	  currentAnimKey: "",
	  pressed: !1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initAnimations(), this.initPosition(), this.autoShow && this.show());
	  },
	  initAnimations: function () {
		this.image = new ig.Image("media/graphics/game/" + this.imageName + ".png");
		this.landscapeTile = this.image.width > this.image.height;
		this.size.x = this.landscapeTile ? this.image.width / 3 : this.image.height;
		this.size.y = this.landscapeTile ? this.image.height : this.image.height / 3;
		this.animSheet = new ig.AnimationSheet(this.image.path, this.size.x, this.size.y);
		this.addAnim("click", 1, [2], !0);
		this.addAnim("hover", 1, [1], !0);
		this.addAnim("idle", 1, [0], !0);
	  },
	  setImage: function (b) {
		this.imageName = b;
		this.anims = {};
		this.initAnimations();
		this.setAnim(this.currentAnimKey);
	  },
	  initPosition: function () {
		var b = this.align.split(" ");
		"center" === b[0] ? this.pos.x -= this.size.x / 2 : "right" === b[0] && (this.pos.x -= this.size.x);
		"middle" === b[1] ? this.pos.y -= this.size.y / 2 : "bottom" === b[1] && (this.pos.y -= this.size.y);
	  },
	  clicked: function () {
		if (this.enabled && this.visible && !this.tweening) {
		  ig.game.playSound("click");
		  this.setAnim("click");
		  if ("function" === typeof this.manager.onButtonClicked) this.manager.onButtonClicked(this.buttonId);
		  this.pressed = !0;
		}
	  },
	  clicking: function () {},
	  released: function () {
		if (this.enabled && this.pressed) {
		  ig.game.playSound("release");
		  this.setAnim("idle");
		  if ("function" === typeof this.manager.onButtonReleased) this.manager.onButtonReleased(this.buttonId);
		  this.pressed = !1;
		}
	  },
	  over: function () {
		this.enabled && (this.hovered = !0, this.setAnim("hover"));
	  },
	  leave: function () {
		this.enabled && (this.hovered = this.pressed = !1, this.setAnim("idle"));
	  },
	  enable: function () {
		this.enabled = !0;
		this.setAnim("idle");
	  },
	  disable: function () {
		this.setAnim("click");
		this.enabled = !1;
	  },
	  isEnabled: function () {
		return this.enabled;
	  },
	  show: function () {
		this.firstShow && (this.startEnable ? this.setAnim("idle") : this.setAnim("click"));
		this.tweening = this.visible = !0;
		this.pressed = !1;
		this.zIndex = this.staticZ ? this.showZ : this.manager.zIndex + 1;
		ig.game.sortEntitiesDeferred();
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.firstShow ? (this.startEnable ? this.enable() : this.disable(), this.firstShow = !1) : this.enable();
		this.tweening = !1;
	  },
	  hide: function () {
		this.disable();
		this.tweening = !0;
		this.tween({
		  scale: {
			x: 0,
			y: 0
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.pressed = this.tweening = this.visible = !1;
		this.zIndex = -1;
		ig.game.sortEntitiesDeferred();
	  },
	  draw: function () {
		this.visible && (this.tweening ? this.drawAnim() : this.parent());
	  },
	  drawAnim: function () {
		this.context.save();
		this.context.translate(this.pos.x + this.size.x / 2, this.pos.y + this.size.y / 2);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.drawImage(this.image.data, this.clip.x, this.clip.y, this.size.x, this.size.y, -this.size.x / 2, -this.size.y / 2, this.size.x, this.size.y);
		this.context.restore();
	  },
	  setAnim: function (b) {
		this.currentAnimKey = b;
		this.currentAnim = this.anims[this.currentAnimKey];
		this.clip.x = this.landscapeTile ? this.currentAnim.tile * this.size.x : 0;
		this.clip.y = this.landscapeTile ? 0 : this.currentAnim.tile * this.size.y;
	  },
	  setZ: function (b) {
		this.zIndex = this.showZ = b;
		ig.game.sortEntitiesDeferred();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.buttons.button-idle-hover-click-div").requires("game.entities.buttons.button-idle-hover-click").defines(function () {
	EntityButtonIdleHoverClickDiv = EntityButtonIdleHoverClick.extend({
	  div_layer_name: "MoreGames",
	  clickableLayer: null,
	  link: "/",
	  newWindow: !1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		_SETTINGS[this.div_layer_name] && (_SETTINGS[this.div_layer_name].Link && (this.link = _SETTINGS[this.div_layer_name].Link), _SETTINGS[this.div_layer_name].NewWindow && (this.newWindow = _SETTINGS[this.div_layer_name].NewWindow), this.clickableLayer = new ClickableDivLayer(this));
	  },
	  enable: function () {
		this.enabled = !0;
		this.setAnim("idle");
		this.showDiv();
	  },
	  disable: function () {
		this.hideDiv();
		this.setAnim("click");
		this.enabled = !1;
	  },
	  isEnabled: function () {
		return this.enabled;
	  },
	  show: function () {
		this.tweening = this.visible = !0;
		this.zIndex = this.manager.zIndex + 1;
		ig.game.sortEntitiesDeferred();
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.firstShow ? (this.startEnable && this.enable(), this.firstShow = !1) : this.enable();
		this.tweening = !1;
	  },
	  hide: function () {
		this.disable();
		this.tweening = !0;
		this.tween({
		  scale: {
			x: 0,
			y: 0
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.tweening = this.visible = !1;
		this.zIndex = -1;
		ig.game.sortEntitiesDeferred();
	  },
	  showDiv: function () {
		var b = ig.domHandler.getElementById("#" + this.div_layer_name);
		ig.domHandler.show(b);
	  },
	  hideDiv: function () {
		var b = ig.domHandler.getElementById("#" + this.div_layer_name);
		ig.domHandler.hide(b);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.buttons.button-idle-hover-click-popup").requires("game.entities.buttons.button-idle-hover-click").defines(function () {
	EntityButtonIdleHoverClickPopup = EntityButtonIdleHoverClick.extend({
	  translateCenter: {
		x: 0,
		y: 0
	  },
	  translateToPos: {
		x: 0,
		y: 0
	  },
	  initPosition: function () {
		this.parent();
		this.translateCenter = this.manager.getCenter();
		this.translateToPos.x = this.pos.x + this.size.x / 2 - this.translateCenter.x;
		this.translateToPos.y = this.pos.y + this.size.y / 2 - this.translateCenter.y;
	  },
	  drawAnim: function () {
		this.context.save();
		this.context.translate(this.translateCenter.x, this.translateCenter.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.translate(this.translateToPos.x, this.translateToPos.y);
		this.context.drawImage(this.image.data, this.clip.x, this.clip.y, this.size.x, this.size.y, -this.size.x / 2, -this.size.y / 2, this.size.x, this.size.y);
		this.context.restore();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-enemy").requires("plugins.box2d.entity").defines(function () {
	EntityPlayEnemy = ig.Box2DEntity.extend({
	  name: "enemy",
	  box2dType: 0,
	  dynamicType: 0,
	  density: 0.5,
	  friction: 0,
	  restitution: 0,
	  angle: 0,
	  gravityFactor: 0,
	  size: {
		x: 32,
		y: 32
	  },
	  offset: {
		x: 0,
		y: 0
	  },
	  anchors: {},
	  pointer: null,
	  images: {
		run: new ig.Image("media/graphics/game/sprite-enemy-soldier-run.png"),
		walk: new ig.Image("media/graphics/game/sprite-enemy-soldier-walk.png")
	  },
	  lands: {},
	  spawnOn: null,
	  moveTo: null,
	  goToLeft: !0,
	  exploded: !1,
	  finishPosition: {
		x: 0,
		y: 0
	  },
	  fell: !1,
	  running: !1,
	  currentMove: "walk",
	  explosionSource: {},
	  thrownAngle: 0,
	  soundLength: 0,
	  started: !1,
	  done: !1,
	  COLS: 7,
	  ROWS: 1,
	  SPEED: {
		walk: 5,
		run: 8,
		"throw": 5
	  },
	  OFFSET: {
		walk: {
		  x: 0,
		  y: 25
		},
		run: {
		  x: 0,
		  y: 24
		},
		"throw": {
		  x: 0,
		  y: 24
		}
	  },
	  playingSound: !1,
	  soundTimer: 0,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initPosition(), this._createBody(), this.initAnimations(), this.initFilter(), this.soundTimer = new ig.Timer(0), this.soundTimer.pause(), ig.game.sortEntitiesDeferred());
	  },
	  initPosition: function () {
		this.spawnOn = this.goToLeft ? this.lands.right : this.lands.left;
		this.pos.x = this.spawnOn.pos.x + (this.spawnOn.size.x - this.size.x) / 2;
		this.pos.y = this.spawnOn.pos.y - this.size.y;
		this.updateMoveTarget();
		this.finishPosition.y = this.pos.y;
	  },
	  updateMoveTarget: function () {
		this.moveTo = this.goToLeft ? this.lands.left : this.lands.right;
		this.finishPosition.x = this.moveTo.getCenter().x;
	  },
	  createBody: function () {},
	  _createBody: function () {
		var b = new Box2D.Dynamics.b2BodyDef();
		b.position = new Box2D.Common.Math.b2Vec2((this.pos.x + this.size.x / 2) * Box2D.SCALE, (this.pos.y + this.size.y / 2) * Box2D.SCALE);
		this.previousBodyPosition = {
		  x: b.position.x,
		  y: b.position.y
		};
		this.angle && (b.angle = this.angle);
		this.previousBodyAngle = b.angle;
		b.type = Box2D.Dynamics.b2Body.b2_dynamicBody;
		this.body = ig.world.CreateBody(b);
		this.body.entity = this;
		b = new Box2D.Dynamics.b2FixtureDef();
		b.shape = new Box2D.Collision.Shapes.b2CircleShape(this.size.x / 2 * Box2D.SCALE);
		b.density = this.density;
		b.friction = this.friction;
		b.restitution = this.restitution;
		this.fixture = this.body.CreateFixture(b);
		this.body.SetUserData(this);
		this.body.SetSleepingAllowed(!1);
	  },
	  initAnimations: function () {
		this.animSheet = new ig.AnimationSheet(this.images.walk.path, this.images.walk.width / this.COLS, this.images.walk.height / this.ROWS);
		this.animSheet2 = new ig.AnimationSheet(this.images.run.path, this.images.run.width / this.COLS, this.images.run.height / this.ROWS);
		this.anims.run = new ig.Animation(this.animSheet2, 0.15, [2, 3, 4, 5, 6, 1]);
		this.anims.throw = new ig.Animation(this.animSheet2, 0.1, [0]);
		this.anims.walk = new ig.Animation(this.animSheet, 0.15, [0, 1, 2, 3, 4, 5, 6]);
		if (this.goToLeft) for (var b in this.anims) this.anims[b].flip.x = !0;
	  },
	  initFilter: function () {
		this.setFilter(ig.game.CATEGORY_BITS.ENEMY, ig.game.CATEGORY_BITS.BRIDGE | ig.game.CATEGORY_BITS.LAND);
	  },
	  setFilter: function (b, c) {
		this.filterData = new Box2D.Dynamics.b2FilterData();
		this.filterData.categoryBits = b;
		this.filterData.maskBits = c;
		this.fixture.SetFilterData(this.filterData);
	  },
	  update: function () {
		this.last = ig.copy(this.pos);
		this.parent();
		this.checkMove();
		this.updateSound();
	  },
	  checkMove: function () {
		if (this.fell) Math.round(this.pos.y) > ig.system.height && this.kill();else if (this.checkingMove) if (Math.round(this.pos.y) > this.finishPosition.y + 20) this.thrownAngle = this.goToLeft ? Math.PI / 2 : -Math.PI / 2, this.fall();else if (Math.round(this.pos.y) === this.finishPosition.y) {
		  var b = this.pos.x + this.size.x / 2;
		  this.goToLeft ? b < this.finishPosition.x && this.stop() : b > this.finishPosition.x && this.stop();
		}
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  getAngle: function (b, c) {
		return Math.atan2(c, b);
	  },
	  move: function (b) {
		this.currentMove = b;
		"throw" === b ? (this.body.SetAngle(this.thrownAngle), this.playingSound = !1) : (this.body.SetAngle(0), this.playingSound = !0, this.playSound());
		this.currentAnim = this.anims[b];
		this.offset.y = this.OFFSET[b].y;
		this.offset.x = this.goToLeft ? this.currentAnim.sheet.width - this.size.x : 0;
		this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(this.goToLeft ? -1 * this.SPEED[b] : this.SPEED[b], 0));
		this.checkingMove = !0;
	  },
	  playSound: function () {
		ig.game.playSound(this.currentMove);
		this.soundTimer.set(ig.soundHandler.soundInfo.sfx[this.currentMove].length);
	  },
	  updateSound: function () {
		this.playingSound && 0 <= this.soundTimer.delta() && this.playSound();
	  },
	  start: function () {
		this.started || (this.move("walk"), this.started = !0);
	  },
	  stop: function () {
		this.started = !0;
		this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0, 0));
		this.checkingMove = !1;
		this.done || (ig.game.enemyPassed++, this.done = !0);
		this.manager.checkEndGame();
		this.kill();
	  },
	  onBombExplode: function (b) {
		if (!this.exploded && !this.fell) {
		  this.explosionSource = b;
		  var c = this.getCenter();
		  b = this.explosionSource.x - c.x;
		  c = this.explosionSource.y - c.y;
		  Math.sqrt(b * b + c * c) <= ig.game.EXPLOSION_DISTANCE ? this.explode() : Math.abs(c) <= ig.game.EXPLOSION_DISTANCE && (this.started ? this.run() : this.stop());
		}
	  },
	  explode: function () {
		var b = this.getCenter(),
		  c = b.x - this.explosionSource.x,
		  b = this.getAngle(c, b.y - this.explosionSource.y),
		  d = Math.cos(b) * ig.game.EXPLOSION_FORCE,
		  e = Math.sin(b) * ig.game.EXPLOSION_FORCE;
		this.body.ApplyForce(new Box2D.Common.Math.b2Vec2(d, e), this.body.GetWorldCenter());
		this.exploded = !0;
		this.thrownAngle = (this.goToLeft = 0 < c) ? b : b - Math.PI;
		this.updateMoveTarget();
		this.initAnimations();
		this.fall();
	  },
	  run: function () {
		var b = this.getCenter().x - this.explosionSource.x,
		  c = -Math.PI / 2,
		  d = Math.cos(c) * ig.game.JUMP_FORCE,
		  c = Math.sin(c) * ig.game.JUMP_FORCE;
		this.body.ApplyForce(new Box2D.Common.Math.b2Vec2(d, c), this.body.GetWorldCenter());
		this.goToLeft = 0 > b;
		this.updateMoveTarget();
		this.initAnimations();
		this.move("run");
	  },
	  fall: function () {
		this.move("throw");
		this.setFilter(ig.game.CATEGORY_BITS.ENEMY, ig.game.CATEGORY_BITS.ENEMY);
		this.fell = !0;
		this.updateScore();
	  },
	  updateScore: function () {
		this.done || (ig.game.addKilledEnemy(), this.done = !0);
		this.manager.checkEndGame();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-enemy-vehicle").requires("game.entities.play-enemy").defines(function () {
	EntityPlayEnemyVehicle = EntityPlayEnemy.extend({
	  density: 1,
	  vehicleType: "car",
	  image: {},
	  lands: {},
	  currentMove: "slow",
	  IMAGE: {
		car: new ig.Image("media/graphics/game/sprite-enemy-car.png"),
		tank: new ig.Image("media/graphics/game/sprite-enemy-tank.png")
	  },
	  OFFSET: {
		car: {
		  x: 30,
		  y: 12
		},
		tank: {
		  x: 44,
		  y: 14
		}
	  },
	  SPEED: {
		car: {
		  slow: 9,
		  fast: 12
		},
		tank: {
		  slow: 5,
		  fast: 10
		}
	  },
	  FRAGMENT_COUNT: 3,
	  CATEGORY_BITS: 2,
	  MASK_BITS: 1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
	  },
	  initAnimations: function () {
		this.image = this.IMAGE[this.vehicleType];
		this.offset = this.OFFSET[this.vehicleType];
		this.speed = this.SPEED[this.vehicleType];
		this.animSheet = new ig.AnimationSheet(this.image.path, this.image.width, this.image.height);
		this.anims.slow = new ig.Animation(this.animSheet, 0.1, [0], !0);
		this.anims.slow.flip.x = this.goToLeft;
		this.currentAnim = this.anims.slow;
	  },
	  move: function (b) {
		this.currentMove = b;
		b = this.goToLeft ? -1 * this.speed[b] : this.speed[b];
		this.body.SetAwake(!0);
		this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(b, 0));
		this.playingSound = this.checkingMove = !0;
		this.playSound();
	  },
	  playSound: function () {
		var b = this.vehicleType + "-" + this.currentMove;
		ig.game.playSound(b);
		this.soundTimer.set(ig.soundHandler.soundInfo.sfx[b].length);
	  },
	  start: function () {
		this.started || (this.move("slow"), this.started = !0);
	  },
	  explode: function () {
		this.playingSound = !1;
		for (var b = 0; b < this.FRAGMENT_COUNT; b++) ig.game.spawnEntity(EntityPlayEnemyVehicleFragment, this.pos.x + this.size.x / 2, this.pos.y + this.size.y / 2, {
		  zIndex: this.zIndex,
		  vehicleType: this.vehicleType,
		  fragmentType: b,
		  flipped: this.goToLeft,
		  explosionCenter: {
			x: this.explosionSource.x,
			y: this.explosionSource.y
		  }
		});
		ig.game.sortEntitiesDeferred();
		this.kill();
		this.updateScore();
	  },
	  run: function () {
		var b = this.getCenter().x - this.explosionSource.x,
		  c = -Math.PI / 2,
		  d = Math.cos(c) * ig.game.JUMP_FORCE,
		  c = Math.sin(c) * ig.game.JUMP_FORCE;
		this.body.ApplyForce(new Box2D.Common.Math.b2Vec2(d, c), this.body.GetWorldCenter());
		this.goToLeft = 0 > b;
		this.updateMoveTarget();
		this.initAnimations();
		this.move("fast");
	  },
	  fall: function () {
		this.playingSound = !1;
		this.setFilter(ig.game.CATEGORY_BITS.ENEMY, 0);
		this.fell = !0;
		this.updateScore();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.play-enemy-vehicle-fragment").requires("plugins.box2d.entity").defines(function () {
	EntityPlayEnemyVehicleFragment = ig.Box2DEntity.extend({
	  box2dType: 0,
	  dynamicType: 0,
	  density: 1,
	  friction: 1,
	  restitution: 0,
	  angle: 0,
	  gravityFactor: 0,
	  size: {
		x: 20,
		y: 20
	  },
	  offset: {
		x: 0,
		y: 0
	  },
	  vehicleType: "car",
	  explosionCenter: null,
	  IMAGE: {
		car: [new ig.Image("media/graphics/game/sprite-enemy-car-part-1.png"), new ig.Image("media/graphics/game/sprite-enemy-car-part-2.png"), new ig.Image("media/graphics/game/sprite-enemy-car-part-2.png")],
		tank: [new ig.Image("media/graphics/game/sprite-enemy-tank-part-1.png"), new ig.Image("media/graphics/game/sprite-enemy-tank-part-2.png"), new ig.Image("media/graphics/game/sprite-enemy-tank-part-3.png")]
	  },
	  SHAPE: {
		car: [0, 1, 1],
		tank: [0, 0, 0]
	  },
	  MARGIN: {
		car: [{
		  x: 0,
		  y: 28
		}, {
		  x: -31,
		  y: 6
		}, {
		  x: 31,
		  y: 6
		}],
		tank: [{
		  x: 5,
		  y: -7
		}, {
		  x: 6,
		  y: 9
		}, {
		  x: -3,
		  y: 22
		}]
	  },
	  DENSITY: {
		car: [1, 0.9, 0.9],
		tank: [1, 0.5, 0.5]
	  },
	  FRICTION: {
		car: [1, 1, 1],
		tank: [1, 1, 1]
	  },
	  RESTITUTION: {
		car: [0, 0.7, 0.7],
		tank: [0, 0, 0]
	  },
	  ANGLE: {
		car: [0, -Math.PI / 4, Math.PI / 4],
		tank: [0, -Math.PI / 6, Math.PI / 6]
	  },
	  CATEGORY_BITS: 2,
	  MASK_BITS: 1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initProperties(), this._createBody(), this.initAnimations(), this.initFilter(), this.initVelocity(), ig.game.sortEntitiesDeferred());
	  },
	  initProperties: function () {
		this.image = this.IMAGE[this.vehicleType][this.fragmentType];
		this.size.x = this.image.width;
		this.size.y = this.image.height;
		this.margin = this.MARGIN[this.vehicleType][this.fragmentType];
		this.pos.x = this.pos.x - this.margin.x - this.size.x / 2;
		this.pos.y = this.pos.y - this.margin.y - this.size.y / 2;
	  },
	  initFilter: function () {
		this.filterData = new Box2D.Dynamics.b2FilterData();
		this.filterData.categoryBits = this.CATEGORY_BITS;
		this.filterData.maskBits = this.MASK_BITS;
		this.fixture.SetFilterData(this.filterData);
	  },
	  createBody: function () {},
	  _createBody: function () {
		var b = new Box2D.Dynamics.b2BodyDef();
		b.position = new Box2D.Common.Math.b2Vec2((this.pos.x + this.size.x / 2) * Box2D.SCALE, (this.pos.y + this.size.y / 2) * Box2D.SCALE);
		this.previousBodyPosition = {
		  x: b.position.x,
		  y: b.position.y
		};
		this.angle && (b.angle = this.angle);
		this.previousBodyAngle = b.angle;
		b.type = Box2D.Dynamics.b2Body.b2_dynamicBody;
		this.body = ig.world.CreateBody(b);
		this.body.entity = this;
		b = new Box2D.Dynamics.b2FixtureDef();
		0 === this.SHAPE[this.vehicleType][this.fragmentType] ? (b.shape = new Box2D.Collision.Shapes.b2PolygonShape(), b.shape.SetAsBox(this.size.x / 2 * Box2D.SCALE, this.size.y / 2 * Box2D.SCALE)) : 1 === this.SHAPE[this.vehicleType][this.fragmentType] && (b.shape = new Box2D.Collision.Shapes.b2CircleShape(this.size.x / 2 * Box2D.SCALE));
		b.density = this.DENSITY[this.vehicleType][this.fragmentType];
		b.friction = this.FRICTION[this.vehicleType][this.fragmentType];
		b.restitution = this.RESTITUTION[this.vehicleType][this.fragmentType];
		this.fixture = this.body.CreateFixture(b);
		this.body.SetUserData(this);
	  },
	  initAnimations: function () {
		this.animSheet = new ig.AnimationSheet(this.image.path, this.image.width, this.image.height);
		this.anims.idle = new ig.Animation(this.animSheet, 0.1, [0], !0);
		this.anims.idle.flip.x = this.flipped;
		this.currentAnim = this.anims.idle;
	  },
	  initVelocity: function () {
		var b = this.getCenter(),
		  c = this.getAngle(b.x - this.explosionCenter.x, b.y - this.explosionCenter.y),
		  d = this.ANGLE[this.vehicleType][this.fragmentType],
		  b = Math.cos(c + d) * ig.game.EXPLOSION_FORCE,
		  c = Math.sin(c + d) * ig.game.EXPLOSION_FORCE;
		this.body.ApplyForce(new Box2D.Common.Math.b2Vec2(b, c), this.body.GetWorldCenter());
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  getAngle: function (b, c) {
		return Math.atan2(c, b);
	  },
	  update: function () {
		this.parent();
		this.killOnOutOfFrame();
	  },
	  draw: function () {
		this.parent();
	  },
	  killOnOutOfFrame: function () {
		(this.pos.x > ig.system.width || 0 > this.pos.x + this.size.x || this.pos.y > ig.system.height) && this.kill();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.screen-hover").requires("impact.entity").defines(function () {
	EntityScreenHover = ig.Entity.extend({
	  maxOpacity: 0.5,
	  opacity: 0,
	  visible: !1,
	  type: ig.Entity.TYPE.A,
	  ignorePause: !0,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.size.x = ig.system.width;
		this.size.y = ig.system.height;
		this.onHidden();
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
		this.context.save();
		this.context.fillStyle = "rgba(0, 0, 0, " + this.opacity + ")";
		this.context.fillRect(this.pos.x, this.pos.y, this.size.x, this.size.y);
		this.context.restore();
	  },
	  show: function () {
		this.visible = !0;
		this.zIndex = ig.game.getHighestZ();
		ig.game.sortEntitiesDeferred();
		this.tween({
		  opacity: this.maxOpacity
		}, 0.5, {
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.tween({
		  opacity: 0
		}, 0.5, {
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		ig.game.sortEntitiesDeferred();
		this.visible = !1;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.popup-tutorial").requires("impact.entity").defines(function () {
	EntityPopupTutorial = ig.Entity.extend({
	  base: new ig.Image("media/graphics/game/popup-window.png"),
	  visible: !1,
	  scale: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  button: {},
	  content: [],
	  homeMode: !1,
	  ignorePause: !0,
	  currentPage: 1,
	  maxPage: 3,
	  title: null,
	  currentImage: null,
	  images: [new ig.Image("media/graphics/game/tutorial-1.png"), new ig.Image("media/graphics/game/tutorial-2.png"), new ig.Image("media/graphics/game/tutorial-3.png")],
	  imagePos: {
		x: 0,
		y: 0
	  },
	  texts: [],
	  textsData: [],
	  textTranslate: {
		x: 0,
		y: 0
	  },
	  textLine: 0,
	  textSize: 21,
	  textFont: "sqb",
	  textColor: "#FFFFFF",
	  IMAGE_OFFSET: {
		x: 0,
		y: -10
	  },
	  TEXT_MAX_LINE_WIDTH_RATIO: 0.9,
	  SCALE: {
		HIDE: {
		  x: 0,
		  y: 0
		},
		SHOW: {
		  x: 1,
		  y: 1
		}
	  },
	  TWEEN_DURATION: 0.5,
	  OFFSET_NAVIGATOR: {
		x: -150,
		y: 15
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.context = ig.system.context;
		this.size.x = this.base.width;
		this.size.y = this.base.height;
		this.pos.x = (ig.system.width - this.size.x) / 2;
		this.pos.y = (ig.system.height - this.size.y) / 2;
		this.drawPos.x = -this.size.x / 2;
		this.drawPos.y = -this.size.y / 2;
		this.translate.x = this.pos.x + this.size.x + this.drawPos.x;
		this.translate.y = this.pos.y + this.size.y + this.drawPos.y;
		this.textsData = _STRINGS.Tutorial[ig.ua.mobile ? "Mobile" : "Desktop"];
		this.spawnContent();
		this.show();
	  },
	  spawnContent: function () {
		this.title = ig.game.spawnEntity(EntityPopupTextTitle, this.pos.x + this.size.x / 2, this.pos.y + 55, {
		  manager: this,
		  text: _STRINGS.Tutorial.Title[this.currentPage - 1],
		  ignorePause: !0,
		  fontSize: 42,
		  strokeSize: 14,
		  fontMargin: {
			x: 0,
			y: 2
		  },
		  showFromParentCenter: !0
		});
		this.content.push(this.title);
		var b = this.pos.x + this.OFFSET_NAVIGATOR.x,
		  c = this.pos.y + this.size.y / 2 + this.OFFSET_NAVIGATOR.y;
		this.button.previous = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "left middle",
		  imageName: "button-icon-previous",
		  buttonId: "previous",
		  autoShow: !1
		});
		b = this.pos.x + this.size.x - this.OFFSET_NAVIGATOR.x;
		this.button.next = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "right middle",
		  imageName: "button-icon-next",
		  buttonId: "next",
		  autoShow: !1
		});
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
		this.context.save();
		this.context.translate(this.translate.x, this.translate.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.drawImage(this.base.data, this.drawPos.x, this.drawPos.y);
		this.context.translate(this.IMAGE_OFFSET.x, this.IMAGE_OFFSET.y);
		this.context.drawImage(this.currentImage.data, this.imagePos.x, this.imagePos.y);
		this.context.translate(this.textTranslate.x, this.textTranslate.y);
		this.context.textAlign = "center";
		this.context.font = this.textSize + "px " + this.textFont;
		this.context.fillStyle = this.textColor;
		for (var b = 0; b < this.texts.length; b++) this.context.fillText(this.texts[b], 0, 0), this.context.translate(0, this.textLine);
		this.context.restore();
	  },
	  show: function () {
		this.screenHover.show();
		this.visible = !0;
		this.zIndex = this.screenHover.zIndex + 1;
		this.setContentVisibility(!0);
		this.updateContent();
		this.updateButtons();
		this.tween({
		  scale: this.SCALE.SHOW
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.content.push(this.button.next);
		this.content.push(this.button.previous);
	  },
	  hide: function () {
		this.screenHover.hide();
		this.setContentVisibility(!1);
		this.tween({
		  scale: this.SCALE.HIDE
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		ig.game.sortEntitiesDeferred();
		this.visible = !1;
		this.manager.onPopupHidden("tutorial");
		this.kill();
	  },
	  setContentVisibility: function (b) {
		b = b ? "show" : "hide";
		for (var c = 0; c < this.content.length; c++) this.content[c][b]();
		ig.game.sortEntitiesDeferred();
	  },
	  updateButtons: function () {
		1 === this.currentPage ? (this.button.previous.hide(), this.button.next.show()) : this.currentPage < this.maxPage ? (this.button.previous.show(), this.button.next.show(), this.button.next.setImage("button-icon-next")) : this.currentPage === this.maxPage && (this.button.previous.show(), this.button.next.setImage("button-icon-play-small"));
	  },
	  updateContent: function () {
		this.title.setText(_STRINGS.Tutorial.Title[this.currentPage - 1]);
		this.currentImage = this.images[this.currentPage - 1];
		this.imagePos.x = -this.currentImage.width / 2;
		this.imagePos.y = -this.currentImage.height / 2;
		var b = ig.game.textManager.wrapToWidth(this.textsData[this.currentPage - 1], this.textFont, this.textSize, this.size.x * this.TEXT_MAX_LINE_WIDTH_RATIO);
		this.texts = b.text;
		this.textTranslate.x = 0;
		this.textTranslate.y = this.currentImage.height / 2 + 1.2 * b.height;
		this.textLine = 1.1 * b.height;
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  onButtonReleased: function (b) {
		"next" === b ? this.currentPage < this.maxPage ? (this.currentPage++, this.updateContent()) : this.hide() : "previous" === b && (this.currentPage--, this.updateContent());
		this.updateButtons();
		this.manager.onPopupButtonClicked("tutorial", b);
	  },
	  kill: function () {
		this.parent();
		for (var b = 0; b < this.content.length; b++) this.content[b].kill();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.popup-text-title").requires("impact.entity").defines(function () {
	EntityPopupTextTitle = ig.Entity.extend({
	  manager: null,
	  font: "sqb",
	  fontSize: 54,
	  strokeSize: 18,
	  fontMargin: {
		x: 0,
		y: 3
	  },
	  visible: !1,
	  scale: {
		x: 0,
		y: 0
	  },
	  spawnPos: {
		x: 0,
		y: 0
	  },
	  translateCenter: {
		x: 0,
		y: 0
	  },
	  translateToPos: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  text: "",
	  showFromParentCenter: !0,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.spawnPos = ig.copy(this.pos), this.updateText());
	  },
	  updateText: function () {
		this.context.save();
		this.context.font = this.fontSize + "px " + this.font;
		this.size.x = this.context.measureText(this.text).width;
		this.size.y = this.fontSize;
		this.showFromParentCenter ? (this.translateCenter = this.manager.getCenter(), this.translateToPos.x = this.spawnPos.x - this.translateCenter.x, this.translateToPos.y = this.spawnPos.y - this.translateCenter.y) : (this.translateCenter = this.getCenter(), this.translateCenter.x -= this.size.x / 2, this.translateCenter.y -= this.size.y / 2);
		this.pos.x = this.spawnPos.x - this.size.x / 2;
		this.pos.y = this.spawnPos.y - this.size.y / 2;
		this.context.restore();
	  },
	  draw: function () {
		this.parent();
		this.visible && (this.context.save(), this.context.translate(this.translateCenter.x, this.translateCenter.y), this.context.scale(this.scale.x, this.scale.y), this.context.translate(this.translateToPos.x, this.translateToPos.y), this.context.textAlign = "center", this.context.textBaseline = "middle", this.context.font = this.fontSize + "px " + this.font, this.context.strokeStyle = "#333b15", this.context.lineWidth = this.strokeSize, this.context.lineJoin = "round", this.context.strokeText(this.text, 0, 0), this.context.translate(this.fontMargin.x, this.fontMargin.y), this.context.fillStyle = "#c3493c", this.context.fillText(this.text, 0, 0), this.context.translate(this.fontMargin.x, -this.fontMargin.y), this.context.fillStyle = "#d6dbf0", this.context.fillText(this.text, 0, 0), this.context.translate(this.fontMargin.x, -this.fontMargin.y), this.context.fillStyle = "#FFFFFF", this.context.fillText(this.text, 0, 0), this.context.restore());
	  },
	  show: function () {
		this.visible = !0;
		this.zIndex = this.manager.zIndex + 1;
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.tween({
		  scale: {
			x: 0,
			y: 0
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		this.visible = !1;
		if ("function" === typeof this.manager.onTextHidden) this.manager.onTextHidden(this.id);
	  },
	  setText: function (b) {
		this.text = b;
		this.updateText();
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.popup-settings").requires("impact.entity").defines(function () {
	EntityPopupSettings = ig.Entity.extend({
	  base: new ig.Image("media/graphics/game/popup-window.png"),
	  visible: !1,
	  scale: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  title: null,
	  slider: {},
	  button: {},
	  homeMode: !1,
	  ignorePause: !0,
	  SCALE: {
		HIDE: {
		  x: 0,
		  y: 0
		},
		SHOW: {
		  x: 1,
		  y: 1
		}
	  },
	  TWEEN_DURATION: 0.5,
	  STARS_NUMBER: 3,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.context = ig.system.context;
		this.size.x = this.base.width;
		this.size.y = this.base.height;
		this.pos.x = (ig.system.width - this.size.x) / 2;
		this.pos.y = (ig.system.height - this.size.y) / 2;
		this.drawPos.x = -this.size.x / 2;
		this.drawPos.y = -this.size.y / 2;
		this.translate.x = this.pos.x + this.size.x + this.drawPos.x;
		this.translate.y = this.pos.y + this.size.y + this.drawPos.y;
		this.spawnContent();
		this.show();
	  },
	  spawnContent: function () {
		var b, c;
		this.title = ig.game.spawnEntity(EntityPopupTextTitle, this.pos.x + this.size.x / 2, this.pos.y + 80, {
		  manager: this,
		  text: _STRINGS.Game.Settings,
		  ignorePause: !0
		});
		b = this.pos.x + this.size.x / 2;
		c = this.pos.y + 0.4 * this.size.y;
		this.slider.music = ig.game.spawnEntity(EntitySettingsSlider, b, c, {
		  manager: this,
		  iconName: "icon-music",
		  index: "music",
		  align: "center middle",
		  pointer: this.pointer,
		  value: ig.game.sessionData.music,
		  ignorePause: !0
		});
		c = this.pos.y + 0.6 * this.size.y;
		this.slider.sound = ig.game.spawnEntity(EntitySettingsSlider, b, c, {
		  manager: this,
		  iconName: "icon-sound",
		  index: "sound",
		  align: "center middle",
		  pointer: this.pointer,
		  value: ig.game.sessionData.sound,
		  ignorePause: !0
		});
		b = this.homeMode ? 1 : 2;
		b = this.pausingGame ? 3 : b;
		var d = this.size.x / (b + 1);
		b = this.pos.x + d;
		c = this.pos.y + 0.9 * this.size.y;
		this.homeMode || (this.button.back = ig.game.spawnEntity(EntityButtonIdleHoverClickPopup, b, c, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-icon-previous",
		  buttonId: "back",
		  autoShow: !1,
		  ignorePause: !0
		}), b += d);
		this.button.home = ig.game.spawnEntity(EntityButtonIdleHoverClickPopup, b, c, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-icon-home",
		  buttonId: "home",
		  autoShow: !1,
		  ignorePause: !0
		});
		this.pausingGame && (this.button.restart = ig.game.spawnEntity(EntityButtonIdleHoverClickPopup, b + d, c, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-icon-retry-small",
		  buttonId: "restart",
		  autoShow: !1,
		  ignorePause: !0
		}));
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
		this.context.save();
		this.context.translate(this.translate.x, this.translate.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.drawImage(this.base.data, this.drawPos.x, this.drawPos.y);
		this.context.restore();
	  },
	  show: function () {
		this.pausingGame && ig.game.pauseGame();
		this.screenHover.show();
		this.visible = !0;
		this.zIndex = this.screenHover.zIndex + 1;
		this.setContentVisibility(!0);
		this.tween({
		  scale: this.SCALE.SHOW
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.screenHover.hide();
		this.setContentVisibility(!1);
		this.tween({
		  scale: this.SCALE.HIDE
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		ig.game.sortEntitiesDeferred();
		this.visible = !1;
		this.manager.onPopupHidden("settings");
		this.kill();
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  setContentVisibility: function (b) {
		var c = b ? "show" : "hide";
		this.title[c]();
		this.slider.music[c]();
		this.slider.sound[c]();
		this.setButtonsVisibility(b);
		ig.game.sortEntitiesDeferred();
	  },
	  onSliderChanged: function (b, c) {
		"sound" === b ? ig.soundHandler.sfxPlayer.volume(c) : ig.soundHandler.bgmPlayer.volume(c);
	  },
	  onSliderReleased: function (b, c) {
		ig.game.playSound("release");
		"sound" === b ? ig.soundHandler.sfxPlayer.volume(c) : ig.soundHandler.bgmPlayer.volume(c);
		ig.game.save(b, Math.round(100 * c) / 100);
	  },
	  setButtonsVisibility: function (b) {
		b = b ? "show" : "hide";
		for (var c in this.button) this.button[c][b]();
	  },
	  onButtonReleased: function (b) {
		this.manager.onPopupButtonClicked("settings", b);
	  },
	  kill: function () {
		this.parent();
		this.title.kill();
		for (var b in this.slider) this.slider[b].kill();
		for (b in this.button) this.button[b].kill();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.popup-result-text-message").requires("impact.entity").defines(function () {
	EntityPopupResultTextMessage = ig.Entity.extend({
	  manager: null,
	  font: "sqb",
	  fontSize: 26,
	  visible: !1,
	  scale: {
		x: 0,
		y: 0
	  },
	  translateCenter: {
		x: 0,
		y: 0
	  },
	  translateToPos: {
		x: 0,
		y: 0
	  },
	  translateLine: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  text: [],
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.initText());
	  },
	  initText: function () {
		if (0 < ig.game.score.stars) {
		  this.text = 2 < ig.game.score.stars ? [_STRINGS.Result.Excellent] : ig.game.score.attack < ig.game.score.destruction ? [_STRINGS.Result.LessAttack] : [_STRINGS.Result.LessDestroy];
		  var b = ig.game.textManager.wrapToWidth(this.text[0], this.font, this.fontSize, 0.9 * this.manager.size.x);
		  this.text = b.text;
		} else this.text = ig.game.score.attack < ig.game.score.destruction ? [_STRINGS.Result.FailAttack + "."] : [_STRINGS.Result.FailDestroy + "."], b = ig.game.textManager.wrapToWidth(this.text[0], this.font, this.fontSize, 0.9 * this.manager.size.x), this.text = b.text, this.text.push(_STRINGS.Result.RetryMessage);
		this.size.x = b.width;
		this.size.y = b.height * this.text.length;
		this.translateLine.y = b.height;
		this.translateCenter = this.manager.getCenter();
		this.translateToPos.x = this.pos.x - this.translateCenter.x;
		this.translateToPos.y = this.pos.y - this.translateCenter.y;
		this.pos.x -= this.size.x / 2;
		this.pos.y -= this.size.y / 2;
	  },
	  draw: function () {
		this.parent();
		if (this.visible) {
		  this.context.save();
		  this.context.translate(this.translateCenter.x, this.translateCenter.y);
		  this.context.scale(this.scale.x, this.scale.y);
		  this.context.translate(this.translateToPos.x, this.translateToPos.y);
		  this.context.textAlign = "center";
		  this.context.textBaseline = "middle";
		  this.context.font = this.fontSize + "px " + this.font;
		  this.context.lineWidth = this.strokeSize;
		  this.context.fillStyle = "rgba(0,0,0,.5)";
		  for (var b = 0; b < this.text.length; b++) this.context.fillText(this.text[b], 0, 0), this.context.translate(this.translateLine.x, this.translateLine.y);
		  this.context.restore();
		}
	  },
	  show: function () {
		this.visible = !0;
		this.zIndex = this.manager.zIndex + 1;
		this.tween({
		  scale: {
			x: 1,
			y: 1
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.tween({
		  scale: {
			x: 0,
			y: 0
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		this.visible = !1;
	  },
	  setText: function (b) {
		this.text = b;
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.popup-result").requires("impact.entity").defines(function () {
	EntityPopupResult = ig.Entity.extend({
	  base: new ig.Image("media/graphics/game/popup-window.png"),
	  screenHover: null,
	  visible: !1,
	  scale: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  title: null,
	  message: null,
	  stars: [],
	  buttons: {},
	  filledStarsCount: 0,
	  levelPassed: !1,
	  lastLevel: !1,
	  buttonNumber: 0,
	  SCALE: {
		HIDE: {
		  x: 0,
		  y: 0
		},
		SHOW: {
		  x: 1,
		  y: 1
		}
	  },
	  TWEEN_DURATION: 0.5,
	  STARS_NUMBER: 3,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.context = ig.system.context;
		this.size.x = this.base.width;
		this.size.y = this.base.height;
		this.pos.x = (ig.system.width - this.size.x) / 2;
		this.pos.y = (ig.system.height - this.size.y) / 2;
		this.drawPos.x = -this.size.x / 2;
		this.drawPos.y = -this.size.y / 2;
		this.translate.x = this.pos.x + this.size.x + this.drawPos.x;
		this.translate.y = this.pos.y + this.size.y + this.drawPos.y;
		this.levelPassed = 0 < ig.game.score.stars;
		this.buttonNumber = (this.lastLevel = ig.game.level === ig.game.levelProvider.levelNumber) || !this.levelPassed ? 2 : 3;
		this.spawnContent();
		this.show();
		this.playSound();
	  },
	  spawnContent: function () {
		var b, c;
		b = this.pos.x + this.size.x / 2;
		c = this.pos.y + 70;
		if (this.levelPassed) {
		  this.title = ig.game.spawnEntity(EntityPopupTextTitle, b, c, {
			manager: this,
			text: _STRINGS.Result.Success
		  });
		  c += 60;
		  this.message = ig.game.spawnEntity(EntityPopupResultTextMessage, b, c, {
			manager: this
		  });
		  var d = this.size.x / 4;
		  b = this.pos.x + d;
		  c += 40 + this.message.size.y;
		  for (var e = 0; e < this.STARS_NUMBER; e++) {
			var f = ig.game.spawnEntity(EntityResultStar, b, c, {
			  manager: this
			});
			this.stars.push(f);
			b += d;
		  }
		  d = this.size.x / (this.buttonNumber + 1);
		  b = this.pos.x + d;
		  c = this.pos.y + this.size.y - 40;
		  this.buttons.retry = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
			manager: this,
			align: "center bottom",
			imageName: "button-icon-retry-small",
			buttonId: "retry",
			autoShow: !1
		  });
		  b += d;
		  this.buttons.home = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
			manager: this,
			align: "center bottom",
			imageName: "button-icon-home",
			buttonId: "home",
			autoShow: !1
		  });
		  !this.lastLevel && this.levelPassed && (this.buttons.next = ig.game.spawnEntity(EntityButtonIdleHoverClick, b + d, c, {
			manager: this,
			align: "center bottom",
			imageName: "button-icon-next",
			buttonId: "next",
			autoShow: !1
		  }));
		} else this.title = ig.game.spawnEntity(EntityPopupTextTitle, b, c, {
		  manager: this,
		  text: _STRINGS.Result.Failed
		}), this.message = ig.game.spawnEntity(EntityPopupResultTextMessage, b, c + 70, {
		  manager: this
		}), d = this.size.x / (this.buttonNumber + 1), b = this.pos.x + d, c = this.pos.y + this.size.y - 70, this.buttons.retry = ig.game.spawnEntity(EntityButtonIdleHoverClickPopup, b, c, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-yes",
		  buttonId: "retry",
		  autoShow: !1
		}), this.buttons.home = ig.game.spawnEntity(EntityButtonIdleHoverClickPopup, b + d, c, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-no",
		  buttonId: "home",
		  autoShow: !1
		});
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.parent();
		this.context.save();
		this.context.translate(this.translate.x, this.translate.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.drawImage(this.base.data, this.drawPos.x, this.drawPos.y);
		this.context.restore();
	  },
	  show: function () {
		this.visible = !0;
		this.zIndex = this.screenHover.zIndex + 1;
		this.setContentVisibility(!0);
		this.levelPassed || this.setButtonsVisibility(!0);
		this.tween({
		  scale: this.SCALE.SHOW
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.levelPassed && this.fillNextStars();
	  },
	  hide: function () {
		this.setContentVisibility(!1);
		this.tween({
		  scale: this.SCALE.HIDE
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		ig.game.sortEntitiesDeferred();
		this.visible = !1;
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  setContentVisibility: function (b) {
		b = b ? "show" : "hide";
		this.title[b]();
		this.message[b]();
		for (var c = 0; c < this.stars.length; c++) this.stars[c][b]();
		ig.game.sortEntitiesDeferred();
	  },
	  fillNextStars: function () {
		this.filledStarsCount < ig.game.score.stars ? this.stars[this.filledStarsCount].fill() : this.setButtonsVisibility(!0);
	  },
	  onStarFilled: function () {
		this.filledStarsCount++;
		this.fillNextStars();
	  },
	  setButtonsVisibility: function (b) {
		b = b ? "show" : "hide";
		for (var c in this.buttons) this.buttons[c][b]();
	  },
	  onButtonReleased: function (b) {
		switch (b) {
		  case "retry":
			ig.game.director.reloadLevel();
			break;
		  case "home":
			ig.game.director.jumpTo(LevelMenu);
			break;
		  case "next":
			ig.game.level++, ig.game.director.reloadLevel();
		}
	  },
	  playSound: function () {
		this.levelPassed ? ig.game.playSound("victory") : ig.game.playSound("lose");
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.result-star").requires("impact.entity").defines(function () {
	EntityResultStar = ig.Entity.extend({
	  manager: null,
	  scale: {
		x: 0,
		y: 0
	  },
	  blank: {
		image: new ig.Image("media/graphics/game/star-empty.png"),
		scale: {
		  x: 0,
		  y: 0
		}
	  },
	  _fill: {
		image: new ig.Image("media/graphics/game/star-filled.png"),
		scale: {
		  x: 0,
		  y: 0
		}
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  translateCenter: {
		x: 0,
		y: 0
	  },
	  translateToPos: {
		x: 0,
		y: 0
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.size.x = this.blank.image.width, this.size.y = this.blank.image.height, this.pos.x -= this.size.x / 2, this.pos.y -= this.size.y / 2, this.drawPos.x = -this.size.x / 2, this.drawPos.y = -this.size.y / 2, this.translateCenter = this.manager.getCenter(), this.translateToPos.x = this.pos.x - this.translateCenter.x + this.size.x / 2, this.translateToPos.y = this.pos.y - this.translateCenter.y + this.size.y / 2, this.translate.x = this.pos.x + this.size.x + this.drawPos.x, this.translate.y = this.pos.y + this.size.y + this.drawPos.y);
	  },
	  draw: function () {
		this.parent();
		this.visible && (this.context.save(), this.context.translate(this.translateCenter.x, this.translateCenter.y), this.context.scale(this.blank.scale.x, this.blank.scale.y), this.context.translate(this.translateToPos.x, this.translateToPos.y), this.context.drawImage(this.blank.image.data, this.drawPos.x, this.drawPos.y), this.context.restore(), this.context.save(), this.context.translate(this.translate.x, this.translate.y), this.context.scale(this._fill.scale.x, this._fill.scale.y), this.context.drawImage(this._fill.image.data, this.drawPos.x, this.drawPos.y), this.context.restore());
	  },
	  show: function () {
		this.visible = !0;
		this.zIndex = this.manager.zIndex + 1;
		this.tween({
		  blank: {
			scale: {
			  x: 1,
			  y: 1
			}
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.tween({
		  blank: {
			scale: {
			  x: 0,
			  y: 0
			}
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		this.visible = !1;
	  },
	  fill: function () {
		this.tween({
		  _fill: {
			scale: {
			  x: 1,
			  y: 1
			}
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onFilled.bind(this)
		}).start();
	  },
	  onFilled: function () {
		this.manager.onStarFilled();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.menu-title").requires("impact.entity").defines(function () {
	EntityMenuTitle = ig.Entity.extend({
	  image: new ig.Image("media/graphics/game/title.png"),
	  drawPos: {
		x: 0,
		y: 0
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  scale: {
		x: 1,
		y: 0
	  },
	  visible: !1,
	  SCALE: {
		SHOW: {
		  x: 1,
		  y: 1
		},
		HIDE: {
		  x: 1,
		  y: 0
		}
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.size.x = this.image.width, this.size.y = this.image.height, this.drawPos.x = -this.size.x / 2, this.drawPos.y = -this.size.y / 2, this.translate.x = this.pos.x + this.size.x + this.drawPos.x, this.translate.y = this.pos.y + this.size.y + this.drawPos.y, this.show());
	  },
	  draw: function () {
		this.context.save();
		this.context.translate(this.translate.x, this.translate.y);
		this.context.scale(this.scale.x, this.scale.y);
		this.context.drawImage(this.image.data, this.drawPos.x, this.drawPos.y);
		this.context.restore();
	  },
	  show: function () {
		this.visible = !0;
		this.zIndex = this.manager.zIndex + 1;
		this.tween({
		  scale: ig.copy(this.SCALE.SHOW)
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {},
	  hide: function () {
		this.tween({
		  scale: ig.copy(this.SCALE.HIDE)
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.zIndex = -1;
		this.visible = !1;
		this.manager.onTitleHidden();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.menu-enemy").requires("plugins.box2d.entity").defines(function () {
	EntityMenuEnemy = ig.Entity.extend({
	  kind: "soldier",
	  sprite: null,
	  animSheet: null,
	  row: 1,
	  col: 1,
	  POSITION: {
		x: 0,
		y: 238
	  },
	  SPEED: {
		soldier: 5,
		car: 9,
		tank: 5
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		if (!ig.global.wm) {
		  "soldier" === this.kind ? (this.sprite = new ig.Image("media/graphics/game/sprite-enemy-soldier-walk.png"), this.col = 7) : this.sprite = new ig.Image("media/graphics/game/sprite-enemy-" + this.kind + ".png");
		  this.size.x = this.sprite.width / this.col;
		  this.size.y = "soldier" === this.kind ? (this.sprite.height - 3) / this.row : this.sprite.height / this.row;
		  this.pos.y = this.POSITION.y - this.size.y;
		  this.animSheet = new ig.AnimationSheet(this.sprite.path, this.size.x, this.size.y);
		  b = [];
		  for (c = 0; c < this.col; c++) b.push(c);
		  this.addAnim("walk", 0.15, b);
		  this.move();
		}
	  },
	  move: function () {
		var b = Math.floor(2 * Math.random());
		this.pos.x = b ? ig.system.width + this.size.x : -this.size.x;
		var c = b ? -this.size.x : ig.system.width + this.size.x,
		  d = Math.abs(this.pos.x - c) / this.SPEED[this.kind] / 10,
		  e = 1 + Math.floor(5 * Math.random());
		this.currentAnim.flip.x = b ? !0 : !1;
		this.tween({
		  pos: {
			x: c
		  }
		}, d, {
		  delay: e,
		  onComplete: this.onStopped.bind(this)
		}).start();
	  },
	  onStopped: function () {
		this.move();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.slider").requires("impact.entity").defines(function () {
	EntitySlider = ig.Entity.extend({
	  manager: null,
	  iconName: "",
	  icon: {
		image: null,
		pos: {
		  x: 0,
		  y: 0
		},
		offset: {
		  x: -52,
		  y: 0
		}
	  },
	  bar: {
		image: new ig.Image("media/graphics/game/slider-empty.png"),
		pos: {
		  x: 0,
		  y: 0
		}
	  },
	  fill: {
		image: new ig.Image("media/graphics/game/slider-fill.png"),
		pos: {
		  x: 0,
		  y: 0
		},
		size: {
		  x: 0,
		  y: 0
		},
		offset: {
		  x: 0,
		  y: -1
		}
	  },
	  knob: {
		image: new ig.Image("media/graphics/game/slider-knob.png"),
		pos: {
		  x: 0,
		  y: 0
		},
		margin: {
		  min: 9,
		  max: 9
		}
	  },
	  actualSize: {
		x: 0,
		y: 0
	  },
	  align: "center middle",
	  value: 0.5,
	  type: ig.Entity.TYPE.A,
	  enabled: !0,
	  updatingValue: !1,
	  pointer: null,
	  slide: {
		min: 0,
		max: 0,
		length: 0
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.icon.image = new ig.Image("media/graphics/game/" + this.iconName + ".png"), this.initSize(), this.initPos(), this.initSlide());
	  },
	  initSize: function () {
		this.size.x = this.bar.image.width;
		this.size.y = this.knob.image.height;
		this.fill.size.y = this.fill.image.height;
		this.actualSize.x = this.size.x - this.icon.offset.x;
		this.actualSize.y = this.icon.image.height;
	  },
	  initPos: function () {
		this.pos.x += (this.actualSize.x - this.size.x) / 2;
		this.pos.y += (this.actualSize.y - this.size.y) / 2;
		this.updateAlign();
		this.bar.pos.x = this.pos.x;
		this.bar.pos.y = this.pos.y + (this.size.y - this.bar.image.height) / 2;
		this.fill.pos.x = this.bar.pos.x + (this.bar.image.width - this.fill.image.width) / 2 + this.fill.offset.x;
		this.fill.pos.y = this.bar.pos.y + (this.bar.image.height - this.fill.image.height) / 2 + this.fill.offset.y;
		this.knob.pos.x = this.fill.pos.x + this.fill.size.x - this.knob.image.width / 2;
		this.knob.pos.y = this.fill.pos.y + (this.fill.image.height - this.knob.image.height) / 2;
		this.icon.pos.x = this.pos.x + this.icon.offset.x;
		this.icon.pos.y = this.pos.y + (this.size.y - this.icon.image.height) / 2 + this.icon.offset.y;
	  },
	  initSlide: function () {
		this.slide.min = this.fill.pos.x + this.knob.margin.min;
		this.slide.max = this.fill.pos.x + this.fill.image.width - this.knob.margin.max;
		this.slide.length = this.slide.max - this.slide.min;
		this.knob.pos.x = this.slide.min + this.slide.length * this.value - this.knob.image.width / 2;
		this.fill.size.x = this.knob.pos.x - this.fill.pos.x + this.knob.image.width / 2;
	  },
	  updateAlign: function () {
		var b = this.align.split(" ");
		switch (b[0]) {
		  case "center":
			this.pos.x -= this.size.x / 2;
			break;
		  case "right":
			this.pos.x -= this.size.x;
		}
		switch (b[1]) {
		  case "middle":
			this.pos.y -= this.size.y / 2;
			break;
		  case "bottom":
			this.pos.y -= this.size.y;
		}
	  },
	  update: function () {
		this.pressed && (this.checkRelease(), this.updateValue());
		this.parent();
	  },
	  updateValue: function () {
		var b = this.pointer.pos.x - this.slide.min;
		0 > b ? b = 0 : b > this.slide.length && (b = this.slide.length);
		var c = b / this.slide.length;
		this.value !== c && (this.value = c, this.manager.onSliderChanged(this.index, this.value));
		this.knob.pos.x = this.slide.min + b - this.knob.image.width / 2;
		this.fill.size.x = this.knob.pos.x - this.fill.pos.x + this.knob.image.width / 2;
	  },
	  checkRelease: function () {
		ig.input.released("click") && this.released();
	  },
	  draw: function () {
		this.context.save();
		this.context.drawImage(this.bar.image.data, this.pos.x, this.pos.y);
		this.fill.size.x && this.context.drawImage(this.fill.image.data, 0, 0, this.fill.size.x, this.fill.size.y, this.fill.pos.x, this.fill.pos.y, this.fill.size.x, this.fill.size.y);
		this.context.drawImage(this.knob.image.data, this.knob.pos.x, this.knob.pos.y);
		this.context.drawImage(this.icon.image.data, this.icon.pos.x, this.icon.pos.y);
		this.context.restore();
	  },
	  clicked: function () {
		this.enabled && (this.pressed = !0);
	  },
	  released: function () {
		this.pressed && (this.pressed = !1, this.manager.onSliderReleased(this.index, this.value));
	  },
	  releasedOutside: function () {
		this.released();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.settings-slider").requires("game.entities.slider").defines(function () {
	EntitySettingsSlider = EntitySlider.extend({
	  enabled: !1,
	  scale: 0,
	  center: {
		parent: {},
		bar: {},
		fill: {},
		knob: {},
		icon: {}
	  },
	  translate: {
		bar: {},
		fill: {},
		knob: {},
		icon: {}
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		this.initTranslate();
		this.show();
	  },
	  initSlide: function () {
		this.parent();
		this.translate.knob.x = this.knob.pos.x - this.center.parent.x + this.knob.image.width / 2;
	  },
	  initTranslate: function () {
		this.center.parent = this.manager.getCenter();
		this.center.bar.x = -this.bar.image.width / 2;
		this.center.bar.y = -this.bar.image.height / 2;
		this.center.fill.x = -this.fill.image.width / 2;
		this.center.fill.y = -this.fill.image.height / 2;
		this.center.knob.x = -this.knob.image.width / 2;
		this.center.knob.y = -this.knob.image.height / 2;
		this.center.icon.x = -this.icon.image.width / 2;
		this.center.icon.y = -this.icon.image.height / 2;
		this.translate.bar.x = this.bar.pos.x - this.center.parent.x + this.bar.image.width / 2;
		this.translate.bar.y = this.bar.pos.y - this.center.parent.y + this.bar.image.height / 2;
		this.translate.fill.x = this.fill.pos.x - this.center.parent.x + this.fill.image.width / 2;
		this.translate.fill.y = this.fill.pos.y - this.center.parent.y + this.fill.image.height / 2;
		this.translate.knob.x = this.knob.pos.x - this.center.parent.x + this.knob.image.width / 2;
		this.translate.knob.y = this.knob.pos.y - this.center.parent.y + this.knob.image.height / 2;
		this.translate.icon.x = this.icon.pos.x - this.center.parent.x + this.icon.image.width / 2;
		this.translate.icon.y = this.icon.pos.y - this.center.parent.y + this.icon.image.height / 2;
	  },
	  updateValue: function () {
		this.parent();
		this.translate.knob.x = this.knob.pos.x - this.center.parent.x + this.knob.image.width / 2;
	  },
	  draw: function () {
		this.drawBar();
		this.drawFill();
		this.drawKnob();
		this.drawIcon();
	  },
	  drawBar: function () {
		this.context.save();
		this.context.translate(this.center.parent.x, this.center.parent.y);
		this.context.scale(this.scale, 1);
		this.context.translate(this.translate.bar.x, this.translate.bar.y);
		this.context.drawImage(this.bar.image.data, this.center.bar.x, this.center.bar.y);
		this.context.restore();
	  },
	  drawFill: function () {
		this.fill.size.x && (this.context.save(), this.context.translate(this.center.parent.x, this.center.parent.y), this.context.scale(this.scale, 1), this.context.translate(this.translate.fill.x, this.translate.fill.y), this.context.drawImage(this.fill.image.data, 0, 0, this.fill.size.x, this.fill.size.y, this.center.fill.x, this.center.fill.y, this.fill.size.x, this.fill.size.y), this.context.restore());
	  },
	  drawKnob: function () {
		this.context.save();
		this.context.translate(this.center.parent.x, this.center.parent.y);
		this.context.scale(this.scale, 1);
		this.context.translate(this.translate.knob.x, this.translate.knob.y);
		this.context.drawImage(this.knob.image.data, this.center.knob.x, this.center.knob.y);
		this.context.restore();
	  },
	  drawIcon: function () {
		this.context.save();
		this.context.translate(this.center.parent.x, this.center.parent.y);
		this.context.scale(this.scale, 1);
		this.context.translate(this.translate.icon.x, this.translate.icon.y);
		this.context.drawImage(this.icon.image.data, this.center.icon.x, this.center.icon.y);
		this.context.restore();
	  },
	  show: function () {
		this.zIndex = this.manager.zIndex + 1;
		ig.game.sortEntitiesDeferred();
		this.tween({
		  scale: 1
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShowed.bind(this)
		}).start();
	  },
	  onShowed: function () {
		this.enabled = !0;
	  },
	  hide: function () {
		this.tween({
		  scale: 0
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.kill();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.level-controller").requires("impact.entity").defines(function () {
	EntityLevelController = ig.Entity.extend({
	  manager: null,
	  title: null,
	  button: {
		next: null,
		previous: null
	  },
	  page: [],
	  pageNumber: 0,
	  currentPage: 0,
	  content: [],
	  levelSelected: !1,
	  TILE_NUMBER: {
		x: 3,
		y: 2
	  },
	  PADDING_TILES: {
		x: 20,
		y: 90
	  },
	  OFFSET_NAVIGATOR: {
		x: 20,
		y: 15
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.size.x = ig.system.width, this.size.y = ig.system.height, this.levelData = ig.game.load("level"), this.spawnContent(), this.setContentVisibility(!0));
	  },
	  spawnContent: function () {
		this.title = ig.game.spawnEntity(EntityPopupTextTitle, this.pos.x + this.size.x / 2, this.pos.y + 50, {
		  manager: this,
		  text: _STRINGS.Game.LevelSelect,
		  showFromParentCenter: !1
		});
		this.content.push(this.title);
		var b = this.pos.x + this.OFFSET_NAVIGATOR.x,
		  c = this.pos.y + this.size.y / 2 + this.OFFSET_NAVIGATOR.y;
		this.button.previous = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "left middle",
		  imageName: "button-icon-previous",
		  buttonId: "previous",
		  autoShow: !1
		});
		this.content.push(this.button.previous);
		b = this.pos.x + this.size.x - this.OFFSET_NAVIGATOR.x;
		this.button.next = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "right middle",
		  imageName: "button-icon-next",
		  buttonId: "next",
		  autoShow: !1
		});
		this.content.push(this.button.next);
		b = this.pos.x + this.size.x / 2;
		c = this.pos.y + this.size.y - 20;
		this.button.home = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "center bottom",
		  imageName: "button-icon-home",
		  buttonId: "home",
		  autoShow: !0
		});
		this.content.push(this.button.home);
		this.spawnLevelTiles();
		ig.game.sortEntitiesDeferred();
	  },
	  spawnLevelTiles: function () {
		var b = ig.game.levelProvider.levelNumber;
		this.pageNumber = Math.ceil(b / (this.TILE_NUMBER.x * this.TILE_NUMBER.y));
		for (var c = (ig.system.width - 2 * (this.button.previous.pos.x + this.button.previous.size.x + this.PADDING_TILES.x)) / this.TILE_NUMBER.x, d = (ig.system.height - 2 * this.PADDING_TILES.y) / this.TILE_NUMBER.y, e = 0, f, j = [], n = 0; n < this.pageNumber; n++) {
		  j = [];
		  y = this.PADDING_TILES.y + d / 2;
		  for (var m = 0; m < this.TILE_NUMBER.y; m++) {
			x = this.button.previous.pos.x + this.button.previous.size.x + this.PADDING_TILES.x + c / 2;
			for (var g = 0; g < this.TILE_NUMBER.x; g++) e < b && (levelData = this.levelData[e], f = ig.game.spawnEntity(EntityLevelTile, x, y, {
			  manager: this,
			  levelIndex: e,
			  enabled: levelData.enabled,
			  previousStarsNumber: levelData.previousStar,
			  starsNumber: levelData.star
			}), this.content.push(f), j.push(f), e++, x += c);
			y += d;
		  }
		  this.page.push(j);
		}
		ig.game.sortEntitiesDeferred();
	  },
	  setContentVisibility: function (b) {
		this.title[b ? "show" : "hide"]();
		this.setPageVisibility(b);
	  },
	  setPageVisibility: function (b) {
		for (var c = b ? "show" : "hide", d = this.page[this.currentPage], e = 0; e < d.length; e++) d[e][c]();
		b && this.updateNavButtons();
	  },
	  updateNavButtons: function () {
		0 === this.currentPage ? (this.button.previous.hide(), this.button.next.show()) : this.currentPage === this.pageNumber - 1 ? (this.button.next.hide(), this.button.previous.show()) : (this.button.previous.show(), this.button.next.show());
	  },
	  draw: function () {},
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  onTileClicked: function (b) {
		this.levelSelected || (ig.game.playSound("click"), ig.game.level = b + 1, ig.game.director.jumpTo(LevelPlay));
	  },
	  onButtonReleased: function (b) {
		switch (b) {
		  case "next":
			this.setPageVisibility(!1);
			this.currentPage++;
			this.setPageVisibility(!0);
			break;
		  case "previous":
			this.setPageVisibility(!1);
			this.currentPage--;
			this.setPageVisibility(!0);
			break;
		  case "home":
			this.setContentVisibility(!1);
		}
	  },
	  kill: function () {
		for (var b = 0; b < this.content.length; b++) this.content[b].kill();
		this.parent();
	  },
	  onTextHidden: function (b) {
		b === this.title.id && (this.kill(), this.manager.onLevelSelectionKilled());
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.level-tile").requires("impact.entity").defines(function () {
	EntityLevelTile = ig.Entity.extend({
	  manager: null,
	  title: null,
	  levels: [],
	  background: new ig.Image("media/graphics/game/button-level-select.png"),
	  image: {
		enable: new ig.Image("media/graphics/game/button-level-select.png"),
		disable: new ig.Image("media/graphics/game/button-level-select-clicked.png")
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  drawPos: {
		x: 0,
		y: 0
	  },
	  scale: {
		x: 0,
		y: 1
	  },
	  type: ig.Entity.TYPE.A,
	  enabled: !1,
	  visible: !1,
	  zIndex: -1,
	  showZ: -1,
	  hovered: !1,
	  _clicked: !1,
	  tweening: !1,
	  text: "",
	  textTranslate: {
		x: 0,
		y: -20
	  },
	  textColor: "rgba(0, 0, 0, .5)",
	  fontSize: 28,
	  font: "sqb",
	  stars: [],
	  updatingStars: !0,
	  starsNumber: 3,
	  previousStarsNumber: 1,
	  SCALE: {
		SHOW: {
		  x: 1,
		  y: 1
		},
		HIDE: {
		  x: 0,
		  y: 1
		},
		HOVER: {
		  x: 1.025,
		  y: 1.025
		}
	  },
	  TWEEN_DURATION: 0.5,
	  OVER_DURATION: 0.25,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.background = this.enabled ? this.image.enable : this.image.disable, this.size.x = this.background.width, this.size.y = this.background.height, this.pos.x -= this.size.x / 2, this.pos.y -= this.size.y / 2, this.drawPos.x = -this.size.x / 2, this.drawPos.y = -this.size.y / 2, this.translate.x = this.pos.x + this.size.x + this.drawPos.x, this.translate.y = this.pos.y + this.size.y + this.drawPos.y, this.text = _STRINGS.Game.Level + " " + (this.levelIndex + 1), this.spawnStars());
	  },
	  spawnStars: function () {
		for (var b = this.size.x / 4, c = this.pos.x + b, d = this.pos.y + 0.6 * this.size.y, e = 0; 3 > e; e++) {
		  var f = ig.game.spawnEntity(EntityLevelTileStar, c, d, {
			manager: this,
			filled: e < this.previousStarsNumber
		  });
		  this.stars.push(f);
		  c += b;
		}
	  },
	  update: function () {
		this.parent();
	  },
	  draw: function () {
		this.visible && (this.context.save(), this.context.translate(this.translate.x, this.translate.y), this.context.scale(this.scale.x, this.scale.y), this.context.drawImage(this.background.data, this.drawPos.x, this.drawPos.y), this.context.translate(this.textTranslate.x, this.textTranslate.y), this.context.font = this.fontSize + "px " + this.font, this.context.fillStyle = this.textColor, this.context.textAlign = "center", this.context.fillText(this.text, 0, 0), this.context.restore());
	  },
	  getCenter: function () {
		return {
		  x: this.pos.x + this.size.x / 2,
		  y: this.pos.y + this.size.y / 2
		};
	  },
	  show: function () {
		this.visible = this.tweening = !0;
		this.zIndex = this.manager.zIndex + 2;
		this.setStarsVisibility(!0);
		ig.game.sortEntitiesDeferred();
		this.tween({
		  scale: this.SCALE.SHOW
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.tweening = !1;
		this.updateStars();
	  },
	  hide: function () {
		this.tweening = !0;
		this.zIndex = this.manager.zIndex;
		this.setStarsVisibility(!1);
		ig.game.sortEntitiesDeferred();
		this.tween({
		  scale: this.SCALE.HIDE
		}, this.TWEEN_DURATION, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.visible = this.tweening = !1;
	  },
	  over: function () {
		this.hovered = !0;
		this.enabled && !this.updatingStars && this.tween({
		  scale: this.SCALE.HOVER
		}, this.OVER_DURATION, {
		  easing: ig.Tween.Easing.Quadratic.EaseOut,
		  onComplete: this.onOvered.bind(this)
		}).start();
	  },
	  onOvered: function () {},
	  leave: function () {
		this._clicked = this.hovered = !1;
		this.enabled && this.tween({
		  scale: this.SCALE.SHOW
		}, this.OVER_DURATION, {
		  easing: ig.Tween.Easing.Quadratic.EaseIn,
		  onComplete: this.onLeaved.bind(this)
		}).start();
	  },
	  onLeaved: function () {},
	  clicked: function () {
		this.enabled && this.visible && (this._clicked = !0);
	  },
	  released: function () {
		if (this.hovered && this._clicked && this.visible && !this.tweening) this.manager.onTileClicked(this.levelIndex);
	  },
	  setStarsVisibility: function (b) {
		b = b ? "show" : "hide";
		for (var c = 0; c < this.stars.length; c++) this.stars[c][b]();
	  },
	  updateStars: function () {
		(this.updatingStars = this.previousStarsNumber < this.starsNumber) ? this.fillNewStars() : this.hovered && this.over();
	  },
	  fillNewStars: function () {
		this.stars[this.previousStarsNumber].fill();
		this.previousStarsNumber++;
	  },
	  onStarFilled: function () {
		this.updateStars();
		ig.game.sessionData.level[this.levelIndex].previousStar = this.previousStarsNumber;
		ig.game.saveAll();
	  },
	  kill: function () {
		for (var b = 0; b < this.stars.length; b++) this.stars[b].kill();
		this.parent();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.entities.level-tile-star").requires("impact.entity").defines(function () {
	EntityLevelTileStar = ig.Entity.extend({
	  manager: null,
	  scale: {
		x: 0,
		y: 0
	  },
	  blank: {
		image: new ig.Image("media/graphics/game/star-little-empty.png"),
		scale: {
		  x: 0,
		  y: 0
		},
		drawPos: {
		  x: 0,
		  y: 0
		}
	  },
	  _fill: {
		image: new ig.Image("media/graphics/game/star-little-filled.png"),
		scale: {
		  x: 0,
		  y: 0
		},
		drawPos: {
		  x: 0,
		  y: 0
		}
	  },
	  translate: {
		x: 0,
		y: 0
	  },
	  translateCenter: {
		x: 0,
		y: 0
	  },
	  translateToPos: {
		x: 0,
		y: 0
	  },
	  tweening: !1,
	  visible: !1,
	  filled: !1,
	  filling: !1,
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.size.x = this.blank.image.width, this.size.y = this.blank.image.height, this.pos.x -= this.size.x / 2, this.pos.y -= this.size.y / 2, this.blank.drawPos.x = -this.size.x / 2, this.blank.drawPos.y = -this.size.y / 2, this._fill.drawPos.x = -this._fill.image.width / 2, this._fill.drawPos.y = -this._fill.image.height / 2, this.translateCenter = this.manager.getCenter(), this.translateToPos.x = this.pos.x - this.translateCenter.x + this.size.x / 2, this.translateToPos.y = this.pos.y - this.translateCenter.y + this.size.y / 2, this.translate.x = this.pos.x + this.size.x + this.blank.drawPos.x, this.translate.y = this.pos.y + this.size.y + this.blank.drawPos.y);
	  },
	  draw: function () {
		this.parent();
		this.visible && (this.context.save(), this.context.translate(this.translateCenter.x, this.translateCenter.y), this.context.scale(this.manager.scale.x, this.manager.scale.y), this.context.translate(this.translateToPos.x, this.translateToPos.y), this.filled ? this.context.drawImage(this._fill.image.data, this._fill.drawPos.x, this._fill.drawPos.y) : this.context.drawImage(this.blank.image.data, this.blank.drawPos.x, this.blank.drawPos.y), this.context.restore(), this.filling && (this.context.save(), this.context.translate(this.translate.x, this.translate.y), this.context.scale(this._fill.scale.x, this._fill.scale.y), this.context.drawImage(this._fill.image.data, this._fill.drawPos.x, this._fill.drawPos.y), this.context.restore()));
	  },
	  show: function () {
		this.tweening = this.visible = !0;
		this.zIndex = this.manager.zIndex + 1;
		this.tween({
		  blank: {
			scale: {
			  x: 1,
			  y: 1
			}
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onShown.bind(this)
		}).start();
	  },
	  onShown: function () {
		this.tweening = !1;
	  },
	  hide: function () {
		this.tweening = !0;
		this.zIndex = this.manager.zIndex + 1;
		this.tween({
		  blank: {
			scale: {
			  x: 0,
			  y: 0
			}
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseIn,
		  onComplete: this.onHidden.bind(this)
		}).start();
	  },
	  onHidden: function () {
		this.visible = this.tweening = !1;
	  },
	  fill: function () {
		this.filling = !0;
		this.tween({
		  _fill: {
			scale: {
			  x: 1,
			  y: 1
			}
		  }
		}, 0.5, {
		  easing: ig.Tween.Easing.Back.EaseOut,
		  onComplete: this.onFilled.bind(this)
		}).start();
	  },
	  onFilled: function () {
		this.filled = !0;
		this.filling = !1;
		this.manager.onStarFilled();
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.level").defines(function () {
	LevelProvider = ig.Class.extend({
	  levelNumber: 12,
	  level: {
		1: {
		  land: {
			left: {
			  x: 0,
			  y: 348
			},
			right: {
			  x: 960,
			  y: 348
			}
		  },
		  showingLand: !0,
		  bridge: [[[{
			x: 0,
			y: 348
		  }, {
			x: 480,
			y: 348
		  }, {
			x: 451,
			y: 377
		  }, {
			x: 0,
			y: 377
		  }], [{
			x: 480,
			y: 434
		  }, {
			x: 451,
			y: 406
		  }, {
			x: 451,
			y: 377
		  }, {
			x: 480,
			y: 348
		  }], [{
			x: 480,
			y: 434
		  }, {
			x: 0,
			y: 473
		  }, {
			x: 0,
			y: 444
		  }, {
			x: 451,
			y: 406
		  }], [{
			x: 72,
			y: 377
		  }, {
			x: 130,
			y: 434
		  }, {
			x: 96,
			y: 439
		  }, {
			x: 34,
			y: 377
		  }], [{
			x: 130,
			y: 377
		  }, {
			x: 173,
			y: 377
		  }, {
			x: 226,
			y: 430
		  }, {
			x: 182,
			y: 430
		  }], [{
			x: 274,
			y: 425
		  }, {
			x: 226,
			y: 377
		  }, {
			x: 269,
			y: 377
		  }, {
			x: 312,
			y: 420
		  }], [{
			x: 370,
			y: 377
		  }, {
			x: 403,
			y: 410
		  }, {
			x: 365,
			y: 415
		  }, {
			x: 326,
			y: 377
		  }], [{
			x: 67,
			y: 439
		  }, {
			x: 19,
			y: 444
		  }, {
			x: 86,
			y: 377
		  }, {
			x: 130,
			y: 377
		  }], [{
			x: 173,
			y: 430
		  }, {
			x: 130,
			y: 434
		  }, {
			x: 187,
			y: 377
		  }, {
			x: 226,
			y: 377
		  }], [{
			x: 278,
			y: 425
		  }, {
			x: 235,
			y: 425
		  }, {
			x: 283,
			y: 377
		  }, {
			x: 326,
			y: 377
		  }], [{
			x: 422,
			y: 377
		  }, {
			x: 384,
			y: 415
		  }, {
			x: 346,
			y: 415
		  }, {
			x: 384,
			y: 377
		  }]], [[{
			x: 960,
			y: 377
		  }, {
			x: 509,
			y: 377
		  }, {
			x: 480,
			y: 348
		  }, {
			x: 960,
			y: 348
		  }], [{
			x: 509,
			y: 406
		  }, {
			x: 480,
			y: 434
		  }, {
			x: 480,
			y: 348
		  }, {
			x: 509,
			y: 377
		  }], [{
			x: 480,
			y: 434
		  }, {
			x: 509,
			y: 406
		  }, {
			x: 960,
			y: 444
		  }, {
			x: 960,
			y: 473
		  }], [{
			x: 576,
			y: 377
		  }, {
			x: 614,
			y: 415
		  }, {
			x: 576,
			y: 415
		  }, {
			x: 538,
			y: 377
		  }], [{
			x: 677,
			y: 377
		  }, {
			x: 725,
			y: 425
		  }, {
			x: 677,
			y: 420
		  }, {
			x: 634,
			y: 377
		  }], [{
			x: 773,
			y: 377
		  }, {
			x: 830,
			y: 434
		  }, {
			x: 787,
			y: 430
		  }, {
			x: 734,
			y: 377
		  }], [{
			x: 830,
			y: 377
		  }, {
			x: 874,
			y: 377
		  }, {
			x: 941,
			y: 444
		  }, {
			x: 893,
			y: 439
		  }], [{
			x: 926,
			y: 377
		  }, {
			x: 864,
			y: 439
		  }, {
			x: 830,
			y: 434
		  }, {
			x: 888,
			y: 377
		  }], [{
			x: 778,
			y: 430
		  }, {
			x: 739,
			y: 425
		  }, {
			x: 787,
			y: 377
		  }, {
			x: 830,
			y: 377
		  }], [{
			x: 686,
			y: 425
		  }, {
			x: 648,
			y: 420
		  }, {
			x: 691,
			y: 377
		  }, {
			x: 734,
			y: 377
		  }], [{
			x: 634,
			y: 377
		  }, {
			x: 595,
			y: 415
		  }, {
			x: 557,
			y: 410
		  }, {
			x: 590,
			y: 377
		  }]]],
		  rope: [],
		  bomb: 4,
		  enemy: {
			left: [0, 0, 0, 0, 0],
			right: [],
			leftIntervalDistance: 75,
			rightIntervalDistance: 75
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		2: {
		  land: {
			left: {
			  x: 0,
			  y: 204
			},
			right: {
			  x: 960,
			  y: 204
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 204
		  }, {
			x: 960,
			y: 233
		  }, {
			x: 0,
			y: 233
		  }, {
			x: 0,
			y: 204
		  }], [{
			x: 442,
			y: 377
		  }, {
			x: 442,
			y: 348
		  }, {
			x: 518,
			y: 348
		  }, {
			x: 518,
			y: 377
		  }], [{
			x: 326,
			y: 353
		  }, {
			x: 442,
			y: 348
		  }, {
			x: 442,
			y: 377
		  }, {
			x: 331,
			y: 382
		  }], [{
			x: 518,
			y: 377
		  }, {
			x: 518,
			y: 348
		  }, {
			x: 634,
			y: 353
		  }, {
			x: 629,
			y: 382
		  }], [{
			x: 230,
			y: 362
		  }, {
			x: 326,
			y: 353
		  }, {
			x: 331,
			y: 382
		  }, {
			x: 235,
			y: 391
		  }], [{
			x: 725,
			y: 391
		  }, {
			x: 629,
			y: 382
		  }, {
			x: 634,
			y: 353
		  }, {
			x: 730,
			y: 362
		  }], [{
			x: 235,
			y: 391
		  }, {
			x: 139,
			y: 406
		  }, {
			x: 134,
			y: 377
		  }, {
			x: 230,
			y: 362
		  }], [{
			x: 139,
			y: 406
		  }, {
			x: 53,
			y: 425
		  }, {
			x: 48,
			y: 396
		  }, {
			x: 134,
			y: 377
		  }], [{
			x: 53,
			y: 425
		  }, {
			x: 0,
			y: 439
		  }, {
			x: 0,
			y: 410
		  }, {
			x: 48,
			y: 396
		  }], [{
			x: 730,
			y: 362
		  }, {
			x: 826,
			y: 377
		  }, {
			x: 821,
			y: 406
		  }, {
			x: 725,
			y: 391
		  }], [{
			x: 826,
			y: 377
		  }, {
			x: 912,
			y: 396
		  }, {
			x: 907,
			y: 425
		  }, {
			x: 821,
			y: 406
		  }], [{
			x: 912,
			y: 396
		  }, {
			x: 960,
			y: 410
		  }, {
			x: 960,
			y: 439
		  }, {
			x: 907,
			y: 425
		  }], [{
			x: 466,
			y: 228
		  }, {
			x: 494,
			y: 228
		  }, {
			x: 494,
			y: 353
		  }, {
			x: 466,
			y: 353
		  }], [{
			x: 898,
			y: 398
		  }, {
			x: 898,
			y: 228
		  }, {
			x: 926,
			y: 228
		  }, {
			x: 926,
			y: 406
		  }], [{
			x: 322,
			y: 358
		  }, {
			x: 322,
			y: 228
		  }, {
			x: 350,
			y: 228
		  }, {
			x: 350,
			y: 358
		  }], [{
			x: 610,
			y: 358
		  }, {
			x: 610,
			y: 228
		  }, {
			x: 638,
			y: 228
		  }, {
			x: 638,
			y: 358
		  }], [{
			x: 206,
			y: 372
		  }, {
			x: 178,
			y: 377
		  }, {
			x: 178,
			y: 228
		  }, {
			x: 206,
			y: 228
		  }], [{
			x: 754,
			y: 228
		  }, {
			x: 782,
			y: 228
		  }, {
			x: 782,
			y: 377
		  }, {
			x: 754,
			y: 372
		  }], [{
			x: 178,
			y: 233
		  }, {
			x: 178,
			y: 262
		  }, {
			x: 66,
			y: 392
		  }, {
			x: 62,
			y: 393
		  }, {
			x: 62,
			y: 351
		  }, {
			x: 163,
			y: 233
		  }], [{
			x: 227,
			y: 363
		  }, {
			x: 206,
			y: 366
		  }, {
			x: 206,
			y: 341
		  }, {
			x: 298,
			y: 233
		  }, {
			x: 322,
			y: 233
		  }, {
			x: 322,
			y: 252
		  }], [{
			x: 466,
			y: 233
		  }, {
			x: 466,
			y: 250
		  }, {
			x: 380,
			y: 351
		  }, {
			x: 350,
			y: 352
		  }, {
			x: 350,
			y: 339
		  }, {
			x: 442,
			y: 233
		  }], [{
			x: 518,
			y: 233
		  }, {
			x: 609,
			y: 339
		  }, {
			x: 610,
			y: 352
		  }, {
			x: 580,
			y: 351
		  }, {
			x: 494,
			y: 250
		  }, {
			x: 494,
			y: 233
		  }], [{
			x: 754,
			y: 337
		  }, {
			x: 754,
			y: 366
		  }, {
			x: 738,
			y: 364
		  }, {
			x: 638,
			y: 247
		  }, {
			x: 638,
			y: 233
		  }, {
			x: 665,
			y: 233
		  }], [{
			x: 62,
			y: 228
		  }, {
			x: 62,
			y: 396
		  }, {
			x: 34,
			y: 406
		  }, {
			x: 34,
			y: 228
		  }], [{
			x: 782,
			y: 233
		  }, {
			x: 797,
			y: 233
		  }, {
			x: 898,
			y: 351
		  }, {
			x: 898,
			y: 393
		  }, {
			x: 894,
			y: 392
		  }, {
			x: 782,
			y: 261
		  }]]],
		  rope: [],
		  bomb: 4,
		  enemy: {
			left: [0, 0, 0, 0, 1, 1],
			right: [],
			leftIntervalDistance: 75,
			rightIntervalDistance: 75
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		3: {
		  land: {
			left: {
			  x: 0,
			  y: 342
			},
			right: {
			  x: 960,
			  y: 342
			}
		  },
		  showingLand: !0,
		  bridge: [[[{
			x: 0,
			y: 342
		  }, {
			x: 960,
			y: 342
		  }, {
			x: 960,
			y: 372
		  }, {
			x: 0,
			y: 372
		  }], [{
			x: 45,
			y: 369
		  }, {
			x: 81,
			y: 369
		  }, {
			x: 0,
			y: 458
		  }, {
			x: 0,
			y: 420
		  }], [{
			x: 960,
			y: 420
		  }, {
			x: 960,
			y: 457
		  }, {
			x: 879,
			y: 370
		  }, {
			x: 915,
			y: 370
		  }], [{
			x: 183,
			y: 240
		  }, {
			x: 183,
			y: 346
		  }, {
			x: 154,
			y: 346
		  }, {
			x: 154,
			y: 266
		  }], [{
			x: 232,
			y: 346
		  }, {
			x: 232,
			y: 205
		  }, {
			x: 260,
			y: 189
		  }, {
			x: 260,
			y: 346
		  }], [{
			x: 310,
			y: 168
		  }, {
			x: 338,
			y: 158
		  }, {
			x: 338,
			y: 346
		  }, {
			x: 310,
			y: 346
		  }], [{
			x: 388,
			y: 146
		  }, {
			x: 417,
			y: 142
		  }, {
			x: 417,
			y: 346
		  }, {
			x: 388,
			y: 346
		  }], [{
			x: 495,
			y: 346
		  }, {
			x: 466,
			y: 346
		  }, {
			x: 467,
			y: 139
		  }, {
			x: 495,
			y: 139
		  }], [{
			x: 544,
			y: 142
		  }, {
			x: 573,
			y: 146
		  }, {
			x: 573,
			y: 346
		  }, {
			x: 544,
			y: 346
		  }], [{
			x: 622,
			y: 159
		  }, {
			x: 650,
			y: 169
		  }, {
			x: 651,
			y: 346
		  }, {
			x: 622,
			y: 346
		  }], [{
			x: 700,
			y: 346
		  }, {
			x: 700,
			y: 190
		  }, {
			x: 728,
			y: 206
		  }, {
			x: 728,
			y: 346
		  }], [{
			x: 777,
			y: 240
		  }, {
			x: 807,
			y: 265
		  }, {
			x: 806,
			y: 346
		  }, {
			x: 777,
			y: 346
		  }], [{
			x: 456,
			y: 113
		  }, {
			x: 504,
			y: 112
		  }, {
			x: 504,
			y: 142
		  }, {
			x: 456,
			y: 142
		  }], [{
			x: 456,
			y: 142
		  }, {
			x: 388,
			y: 150
		  }, {
			x: 389,
			y: 120
		  }, {
			x: 456,
			y: 113
		  }], [{
			x: 388,
			y: 150
		  }, {
			x: 332,
			y: 165
		  }, {
			x: 324,
			y: 135
		  }, {
			x: 389,
			y: 120
		  }], [{
			x: 332,
			y: 165
		  }, {
			x: 282,
			y: 184
		  }, {
			x: 267,
			y: 158
		  }, {
			x: 324,
			y: 135
		  }], [{
			x: 282,
			y: 184
		  }, {
			x: 231,
			y: 211
		  }, {
			x: 212,
			y: 187
		  }, {
			x: 267,
			y: 158
		  }], [{
			x: 231,
			y: 211
		  }, {
			x: 180,
			y: 248
		  }, {
			x: 157,
			y: 227
		  }, {
			x: 212,
			y: 187
		  }], [{
			x: 180,
			y: 248
		  }, {
			x: 135,
			y: 291
		  }, {
			x: 110,
			y: 271
		  }, {
			x: 157,
			y: 227
		  }], [{
			x: 135,
			y: 291
		  }, {
			x: 94,
			y: 345
		  }, {
			x: 56,
			y: 345
		  }, {
			x: 110,
			y: 271
		  }], [{
			x: 504,
			y: 112
		  }, {
			x: 568,
			y: 119
		  }, {
			x: 562,
			y: 147
		  }, {
			x: 504,
			y: 142
		  }], [{
			x: 568,
			y: 119
		  }, {
			x: 623,
			y: 132
		  }, {
			x: 615,
			y: 161
		  }, {
			x: 562,
			y: 147
		  }], [{
			x: 623,
			y: 132
		  }, {
			x: 674,
			y: 149
		  }, {
			x: 664,
			y: 178
		  }, {
			x: 615,
			y: 161
		  }], [{
			x: 674,
			y: 149
		  }, {
			x: 731,
			y: 176
		  }, {
			x: 716,
			y: 202
		  }, {
			x: 664,
			y: 178
		  }], [{
			x: 731,
			y: 176
		  }, {
			x: 784,
			y: 211
		  }, {
			x: 766,
			y: 236
		  }, {
			x: 716,
			y: 202
		  }], [{
			x: 784,
			y: 211
		  }, {
			x: 823,
			y: 243
		  }, {
			x: 802,
			y: 267
		  }, {
			x: 766,
			y: 236
		  }], [{
			x: 823,
			y: 243
		  }, {
			x: 861,
			y: 284
		  }, {
			x: 836,
			y: 304
		  }, {
			x: 802,
			y: 267
		  }], [{
			x: 861,
			y: 284
		  }, {
			x: 906,
			y: 345
		  }, {
			x: 868,
			y: 346
		  }, {
			x: 836,
			y: 304
		  }]]],
		  rope: [],
		  bomb: 4,
		  enemy: {
			left: [0, 0, 0, 0],
			right: [1, 1],
			leftIntervalDistance: 75,
			rightIntervalDistance: 75
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		4: {
		  land: {
			left: {
			  x: 0,
			  y: 265
			},
			right: {
			  x: 960,
			  y: 265
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 0,
			y: 265
		  }, {
			x: 960,
			y: 265
		  }, {
			x: 960,
			y: 294
		  }, {
			x: 0,
			y: 294
		  }], [{
			x: 48,
			y: 449
		  }, {
			x: 106,
			y: 430
		  }, {
			x: 130,
			y: 454
		  }, {
			x: 48,
			y: 482
		  }], [{
			x: 542,
			y: 382
		  }, {
			x: 542,
			y: 410
		  }, {
			x: 418,
			y: 410
		  }, {
			x: 418,
			y: 382
		  }], [{
			x: 542,
			y: 382
		  }, {
			x: 619,
			y: 386
		  }, {
			x: 614,
			y: 415
		  }, {
			x: 542,
			y: 410
		  }], [{
			x: 418,
			y: 410
		  }, {
			x: 346,
			y: 415
		  }, {
			x: 341,
			y: 386
		  }, {
			x: 418,
			y: 382
		  }], [{
			x: 619,
			y: 386
		  }, {
			x: 701,
			y: 396
		  }, {
			x: 691,
			y: 425
		  }, {
			x: 614,
			y: 415
		  }], [{
			x: 346,
			y: 415
		  }, {
			x: 269,
			y: 425
		  }, {
			x: 259,
			y: 396
		  }, {
			x: 341,
			y: 386
		  }], [{
			x: 701,
			y: 396
		  }, {
			x: 778,
			y: 410
		  }, {
			x: 768,
			y: 439
		  }, {
			x: 691,
			y: 425
		  }], [{
			x: 269,
			y: 425
		  }, {
			x: 192,
			y: 439
		  }, {
			x: 182,
			y: 410
		  }, {
			x: 259,
			y: 396
		  }], [{
			x: 778,
			y: 410
		  }, {
			x: 854,
			y: 430
		  }, {
			x: 830,
			y: 454
		  }, {
			x: 768,
			y: 439
		  }], [{
			x: 192,
			y: 439
		  }, {
			x: 130,
			y: 454
		  }, {
			x: 106,
			y: 430
		  }, {
			x: 182,
			y: 410
		  }], [{
			x: 48,
			y: 482
		  }, {
			x: 0,
			y: 506
		  }, {
			x: 0,
			y: 470
		  }, {
			x: 48,
			y: 449
		  }], [{
			x: 854,
			y: 430
		  }, {
			x: 912,
			y: 449
		  }, {
			x: 912,
			y: 482
		  }, {
			x: 830,
			y: 454
		  }], [{
			x: 912,
			y: 449
		  }, {
			x: 960,
			y: 471
		  }, {
			x: 960,
			y: 506
		  }, {
			x: 912,
			y: 482
		  }], [{
			x: 60,
			y: 291
		  }, {
			x: 60,
			y: 449
		  }, {
			x: 30,
			y: 460
		  }, {
			x: 30,
			y: 291
		  }], [{
			x: 146,
			y: 291
		  }, {
			x: 146,
			y: 423
		  }, {
			x: 118,
			y: 431
		  }, {
			x: 117,
			y: 291
		  }], [{
			x: 234,
			y: 291
		  }, {
			x: 234,
			y: 405
		  }, {
			x: 204,
			y: 410
		  }, {
			x: 204,
			y: 291
		  }], [{
			x: 321,
			y: 291
		  }, {
			x: 321,
			y: 393
		  }, {
			x: 291,
			y: 396
		  }, {
			x: 291,
			y: 291
		  }], [{
			x: 408,
			y: 290
		  }, {
			x: 408,
			y: 386
		  }, {
			x: 378,
			y: 388
		  }, {
			x: 378,
			y: 290
		  }], [{
			x: 495,
			y: 291
		  }, {
			x: 494,
			y: 385
		  }, {
			x: 465,
			y: 385
		  }, {
			x: 465,
			y: 291
		  }], [{
			x: 582,
			y: 290
		  }, {
			x: 582,
			y: 389
		  }, {
			x: 553,
			y: 387
		  }, {
			x: 553,
			y: 291
		  }], [{
			x: 668,
			y: 291
		  }, {
			x: 669,
			y: 396
		  }, {
			x: 640,
			y: 393
		  }, {
			x: 640,
			y: 291
		  }], [{
			x: 756,
			y: 291
		  }, {
			x: 756,
			y: 411
		  }, {
			x: 727,
			y: 405
		  }, {
			x: 727,
			y: 291
		  }], [{
			x: 843,
			y: 290
		  }, {
			x: 843,
			y: 432
		  }, {
			x: 813,
			y: 424
		  }, {
			x: 813,
			y: 290
		  }], [{
			x: 930,
			y: 290
		  }, {
			x: 930,
			y: 462
		  }, {
			x: 900,
			y: 450
		  }, {
			x: 901,
			y: 290
		  }], [{
			x: 59,
			y: 294
		  }, {
			x: 81,
			y: 294
		  }, {
			x: 118,
			y: 381
		  }, {
			x: 117,
			y: 426
		  }, {
			x: 107,
			y: 429
		  }, {
			x: 59,
			y: 318
		  }], [{
			x: 146,
			y: 294
		  }, {
			x: 167,
			y: 294
		  }, {
			x: 204,
			y: 369
		  }, {
			x: 204,
			y: 406
		  }, {
			x: 191,
			y: 409
		  }, {
			x: 146,
			y: 318
		  }], [{
			x: 234,
			y: 319
		  }, {
			x: 234,
			y: 294
		  }, {
			x: 253,
			y: 294
		  }, {
			x: 291,
			y: 359
		  }, {
			x: 291,
			y: 392
		  }, {
			x: 277,
			y: 394
		  }], [{
			x: 320,
			y: 318
		  }, {
			x: 321,
			y: 294
		  }, {
			x: 341,
			y: 294
		  }, {
			x: 378,
			y: 354
		  }, {
			x: 378,
			y: 384
		  }, {
			x: 363,
			y: 385
		  }], [{
			x: 408,
			y: 294
		  }, {
			x: 429,
			y: 294
		  }, {
			x: 465,
			y: 348
		  }, {
			x: 465,
			y: 382
		  }, {
			x: 452,
			y: 382
		  }, {
			x: 408,
			y: 315
		  }], [{
			x: 494,
			y: 349
		  }, {
			x: 531,
			y: 294
		  }, {
			x: 553,
			y: 294
		  }, {
			x: 553,
			y: 314
		  }, {
			x: 507,
			y: 382
		  }, {
			x: 494,
			y: 382
		  }], [{
			x: 582,
			y: 354
		  }, {
			x: 620,
			y: 294
		  }, {
			x: 640,
			y: 294
		  }, {
			x: 640,
			y: 317
		  }, {
			x: 596,
			y: 385
		  }, {
			x: 582,
			y: 384
		  }], [{
			x: 669,
			y: 360
		  }, {
			x: 706,
			y: 294
		  }, {
			x: 727,
			y: 294
		  }, {
			x: 727,
			y: 318
		  }, {
			x: 683,
			y: 394
		  }, {
			x: 669,
			y: 392
		  }], [{
			x: 756,
			y: 368
		  }, {
			x: 794,
			y: 294
		  }, {
			x: 813,
			y: 294
		  }, {
			x: 813,
			y: 319
		  }, {
			x: 768,
			y: 409
		  }, {
			x: 756,
			y: 406
		  }], [{
			x: 843,
			y: 378
		  }, {
			x: 880,
			y: 294
		  }, {
			x: 901,
			y: 294
		  }, {
			x: 901,
			y: 318
		  }, {
			x: 853,
			y: 429
		  }, {
			x: 843,
			y: 427
		  }]]],
		  rope: [],
		  bomb: 4,
		  enemy: {
			left: [1, 1, 1, 2, 2, 2],
			right: [],
			leftIntervalDistance: 60,
			rightIntervalDistance: 50
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		5: {
		  land: {
			left: {
			  x: 0,
			  y: 343
			},
			right: {
			  x: 960,
			  y: 343
			}
		  },
		  showingLand: !0,
		  bridge: [[[{
			x: 960,
			y: 343
		  }, {
			x: 960,
			y: 372
		  }, {
			x: 0,
			y: 372
		  }, {
			x: 0,
			y: 343
		  }], [{
			x: 0,
			y: 343
		  }, {
			x: 146,
			y: 195
		  }, {
			x: 167,
			y: 215
		  }, {
			x: 41,
			y: 343
		  }], [{
			x: 960,
			y: 343
		  }, {
			x: 918,
			y: 343
		  }, {
			x: 793,
			y: 216
		  }, {
			x: 814,
			y: 195
		  }], [{
			x: 784,
			y: 225
		  }, {
			x: 176,
			y: 224
		  }, {
			x: 146,
			y: 195
		  }, {
			x: 814,
			y: 195
		  }], [{
			x: 176,
			y: 343
		  }, {
			x: 146,
			y: 343
		  }, {
			x: 146,
			y: 236
		  }, {
			x: 167,
			y: 215
		  }, {
			x: 176,
			y: 224
		  }], [{
			x: 784,
			y: 225
		  }, {
			x: 793,
			y: 216
		  }, {
			x: 814,
			y: 237
		  }, {
			x: 814,
			y: 343
		  }, {
			x: 784,
			y: 343
		  }], [{
			x: 632,
			y: 343
		  }, {
			x: 632,
			y: 223
		  }, {
			x: 662,
			y: 223
		  }, {
			x: 662,
			y: 343
		  }], [{
			x: 494,
			y: 223
		  }, {
			x: 494,
			y: 343
		  }, {
			x: 466,
			y: 343
		  }, {
			x: 466,
			y: 223
		  }], [{
			x: 328,
			y: 343
		  }, {
			x: 298,
			y: 343
		  }, {
			x: 298,
			y: 223
		  }, {
			x: 328,
			y: 223
		  }], [{
			x: 176,
			y: 313
		  }, {
			x: 264,
			y: 223
		  }, {
			x: 298,
			y: 223
		  }, {
			x: 298,
			y: 231
		  }, {
			x: 188,
			y: 343
		  }, {
			x: 176,
			y: 343
		  }], [{
			x: 662,
			y: 231
		  }, {
			x: 662,
			y: 224
		  }, {
			x: 696,
			y: 223
		  }, {
			x: 784,
			y: 314
		  }, {
			x: 784,
			y: 343
		  }, {
			x: 773,
			y: 343
		  }], [{
			x: 494,
			y: 231
		  }, {
			x: 494,
			y: 223
		  }, {
			x: 528,
			y: 223
		  }, {
			x: 632,
			y: 328
		  }, {
			x: 632,
			y: 343
		  }, {
			x: 606,
			y: 343
		  }], [{
			x: 466,
			y: 223
		  }, {
			x: 466,
			y: 230
		  }, {
			x: 354,
			y: 343
		  }, {
			x: 328,
			y: 343
		  }, {
			x: 328,
			y: 328
		  }, {
			x: 432,
			y: 223
		  }]]],
		  rope: [],
		  bomb: 4,
		  enemy: {
			left: [1, 1, 1, 0, 0, 0, 0, 1],
			right: [],
			leftIntervalDistance: 55,
			rightIntervalDistance: 100
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		6: {
		  land: {
			left: {
			  x: 0,
			  y: 385
			},
			right: {
			  x: 960,
			  y: 385
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 385
		  }, {
			x: 960,
			y: 415
		  }, {
			x: 0,
			y: 415
		  }, {
			x: 0,
			y: 385
		  }], [{
			x: 200,
			y: 105
		  }, {
			x: 230,
			y: 105
		  }, {
			x: 230,
			y: 390
		  }, {
			x: 200,
			y: 390
		  }], [{
			x: 230,
			y: 410
		  }, {
			x: 230,
			y: 540
		  }, {
			x: 200,
			y: 540
		  }, {
			x: 200,
			y: 410
		  }], [{
			x: 730,
			y: 105
		  }, {
			x: 760,
			y: 105
		  }, {
			x: 760,
			y: 390
		  }, {
			x: 730,
			y: 390
		  }], [{
			x: 730,
			y: 410
		  }, {
			x: 760,
			y: 410
		  }, {
			x: 760,
			y: 540
		  }, {
			x: 730,
			y: 540
		  }]]],
		  rope: [{
			start: {
			  x: 200,
			  y: 105
			},
			end: {
			  x: 0,
			  y: 385
			}
		  }, {
			start: {
			  x: 230,
			  y: 105
			},
			end: {
			  x: 480,
			  y: 385
			}
		  }, {
			start: {
			  x: 730,
			  y: 105
			},
			end: {
			  x: 480,
			  y: 385
			}
		  }, {
			start: {
			  x: 760,
			  y: 105
			},
			end: {
			  x: 960,
			  y: 385
			}
		  }],
		  bomb: 4,
		  enemy: {
			left: [],
			right: [1, 1, 1, 0, 0, 0, 2],
			leftIntervalDistance: 60,
			rightIntervalDistance: 60
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		7: {
		  land: {
			left: {
			  x: 0,
			  y: 270
			},
			right: {
			  x: 960,
			  y: 270
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 271
		  }, {
			x: 960,
			y: 300
		  }, {
			x: 0,
			y: 300
		  }, {
			x: 0,
			y: 271
		  }], [{
			x: 24,
			y: 295
		  }, {
			x: 24,
			y: 348
		  }, {
			x: 0,
			y: 372
		  }, {
			x: 0,
			y: 295
		  }], [{
			x: 110,
			y: 295
		  }, {
			x: 110,
			y: 401
		  }, {
			x: 82,
			y: 382
		  }, {
			x: 82,
			y: 295
		  }], [{
			x: 144,
			y: 295
		  }, {
			x: 173,
			y: 295
		  }, {
			x: 173,
			y: 540
		  }, {
			x: 144,
			y: 540
		  }], [{
			x: 960,
			y: 295
		  }, {
			x: 960,
			y: 372
		  }, {
			x: 936,
			y: 348
		  }, {
			x: 936,
			y: 295
		  }], [{
			x: 850,
			y: 295
		  }, {
			x: 878,
			y: 295
		  }, {
			x: 878,
			y: 382
		  }, {
			x: 850,
			y: 401
		  }], [{
			x: 816,
			y: 295
		  }, {
			x: 816,
			y: 540
		  }, {
			x: 787,
			y: 540
		  }, {
			x: 787,
			y: 295
		  }], [{
			x: 240,
			y: 295
		  }, {
			x: 240,
			y: 382
		  }, {
			x: 211,
			y: 401
		  }, {
			x: 211,
			y: 295
		  }], [{
			x: 720,
			y: 295
		  }, {
			x: 749,
			y: 295
		  }, {
			x: 749,
			y: 401
		  }, {
			x: 720,
			y: 382
		  }], [{
			x: 293,
			y: 295
		  }, {
			x: 326,
			y: 295
		  }, {
			x: 326,
			y: 338
		  }, {
			x: 293,
			y: 353
		  }], [{
			x: 667,
			y: 353
		  }, {
			x: 634,
			y: 338
		  }, {
			x: 634,
			y: 295
		  }, {
			x: 667,
			y: 295
		  }], [{
			x: 168,
			y: 434
		  }, {
			x: 221,
			y: 386
		  }, {
			x: 240,
			y: 415
		  }, {
			x: 168,
			y: 487
		  }], [{
			x: 720,
			y: 415
		  }, {
			x: 739,
			y: 386
		  }, {
			x: 792,
			y: 434
		  }, {
			x: 792,
			y: 487
		  }], [{
			x: 221,
			y: 386
		  }, {
			x: 302,
			y: 343
		  }, {
			x: 317,
			y: 372
		  }, {
			x: 240,
			y: 415
		  }], [{
			x: 720,
			y: 415
		  }, {
			x: 643,
			y: 372
		  }, {
			x: 658,
			y: 343
		  }, {
			x: 739,
			y: 386
		  }], [{
			x: 149,
			y: 487
		  }, {
			x: 82,
			y: 415
		  }, {
			x: 101,
			y: 386
		  }, {
			x: 149,
			y: 434
		  }], [{
			x: 82,
			y: 415
		  }, {
			x: 0,
			y: 372
		  }, {
			x: 24,
			y: 348
		  }, {
			x: 101,
			y: 386
		  }], [{
			x: 811,
			y: 434
		  }, {
			x: 859,
			y: 386
		  }, {
			x: 878,
			y: 415
		  }, {
			x: 811,
			y: 487
		  }], [{
			x: 859,
			y: 386
		  }, {
			x: 936,
			y: 348
		  }, {
			x: 960,
			y: 372
		  }, {
			x: 878,
			y: 415
		  }], [{
			x: 466,
			y: 295
		  }, {
			x: 494,
			y: 295
		  }, {
			x: 494,
			y: 319
		  }, {
			x: 466,
			y: 319
		  }], [{
			x: 379,
			y: 329
		  }, {
			x: 379,
			y: 295
		  }, {
			x: 408,
			y: 295
		  }, {
			x: 408,
			y: 329
		  }], [{
			x: 552,
			y: 295
		  }, {
			x: 581,
			y: 295
		  }, {
			x: 581,
			y: 329
		  }, {
			x: 552,
			y: 329
		  }], [{
			x: 302,
			y: 343
		  }, {
			x: 384,
			y: 319
		  }, {
			x: 398,
			y: 348
		  }, {
			x: 317,
			y: 372
		  }], [{
			x: 643,
			y: 372
		  }, {
			x: 562,
			y: 348
		  }, {
			x: 576,
			y: 319
		  }, {
			x: 658,
			y: 343
		  }], [{
			x: 384,
			y: 319
		  }, {
			x: 480,
			y: 310
		  }, {
			x: 480,
			y: 338
		  }, {
			x: 398,
			y: 348
		  }], [{
			x: 480,
			y: 310
		  }, {
			x: 576,
			y: 319
		  }, {
			x: 562,
			y: 348
		  }, {
			x: 480,
			y: 338
		  }]]],
		  rope: [],
		  bomb: 4,
		  enemy: {
			left: [1, 1, 1, 1, 1],
			right: [1, 1, 1, 1, 1],
			leftIntervalDistance: 90,
			rightIntervalDistance: 90
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		8: {
		  land: {
			left: {
			  x: 0,
			  y: 170
			},
			right: {
			  x: 960,
			  y: 170
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 170
		  }, {
			x: 960,
			y: 199
		  }, {
			x: 0,
			y: 199
		  }, {
			x: 0,
			y: 170
		  }], [{
			x: 163,
			y: 425
		  }, {
			x: 163,
			y: 540
		  }, {
			x: 134,
			y: 540
		  }, {
			x: 134,
			y: 425
		  }], [{
			x: 134,
			y: 425
		  }, {
			x: 86,
			y: 199
		  }, {
			x: 115,
			y: 199
		  }, {
			x: 163,
			y: 425
		  }], [{
			x: 254,
			y: 425
		  }, {
			x: 307,
			y: 199
		  }, {
			x: 336,
			y: 199
		  }, {
			x: 283,
			y: 425
		  }], [{
			x: 283,
			y: 425
		  }, {
			x: 283,
			y: 540
		  }, {
			x: 254,
			y: 540
		  }, {
			x: 254,
			y: 425
		  }], [{
			x: 151,
			y: 396
		  }, {
			x: 266,
			y: 396
		  }, {
			x: 259,
			y: 425
		  }, {
			x: 158,
			y: 425
		  }], [{
			x: 706,
			y: 425
		  }, {
			x: 706,
			y: 540
		  }, {
			x: 677,
			y: 540
		  }, {
			x: 677,
			y: 425
		  }], [{
			x: 677,
			y: 425
		  }, {
			x: 624,
			y: 199
		  }, {
			x: 653,
			y: 199
		  }, {
			x: 706,
			y: 425
		  }], [{
			x: 797,
			y: 425
		  }, {
			x: 845,
			y: 199
		  }, {
			x: 874,
			y: 199
		  }, {
			x: 826,
			y: 425
		  }], [{
			x: 826,
			y: 425
		  }, {
			x: 826,
			y: 540
		  }, {
			x: 797,
			y: 540
		  }, {
			x: 797,
			y: 425
		  }], [{
			x: 694,
			y: 396
		  }, {
			x: 808,
			y: 396
		  }, {
			x: 802,
			y: 425
		  }, {
			x: 701,
			y: 425
		  }]]],
		  rope: [],
		  bomb: 7,
		  enemy: {
			left: [0, 0, 0, 0, 2, 2, 1, 1],
			right: [0, 0, 0, 0, 2, 2, 1, 1],
			leftIntervalDistance: 100,
			rightIntervalDistance: 100
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		9: {
		  land: {
			left: {
			  x: 0,
			  y: 276
			},
			right: {
			  x: 960,
			  y: 276
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 276
		  }, {
			x: 960,
			y: 305
		  }, {
			x: 0,
			y: 305
		  }, {
			x: 0,
			y: 276
		  }], [{
			x: 206,
			y: 305
		  }, {
			x: 206,
			y: 540
		  }, {
			x: 178,
			y: 540
		  }, {
			x: 178,
			y: 305
		  }], [{
			x: 494,
			y: 305
		  }, {
			x: 494,
			y: 540
		  }, {
			x: 466,
			y: 540
		  }, {
			x: 466,
			y: 305
		  }], [{
			x: 754,
			y: 305
		  }, {
			x: 782,
			y: 305
		  }, {
			x: 782,
			y: 540
		  }, {
			x: 754,
			y: 540
		  }]]],
		  rope: [],
		  bomb: 5,
		  enemy: {
			left: [1, 1, 0, 0, 0, 0],
			right: [1, 1, 0, 0, 0, 0],
			leftIntervalDistance: 70,
			rightIntervalDistance: 70
		  },
		  startOffset: {
			x: 0,
			y: -275
		  }
		},
		10: {
		  land: {
			left: {
			  x: 0,
			  y: 410
			},
			right: {
			  x: 960,
			  y: 410
			}
		  },
		  showingLand: !0,
		  bridge: [[[{
			x: 960,
			y: 410
		  }, {
			x: 960,
			y: 439
		  }, {
			x: 0,
			y: 439
		  }, {
			x: 0,
			y: 410
		  }], [{
			x: 946,
			y: 74
		  }, {
			x: 917,
			y: 103
		  }, {
			x: 48,
			y: 103
		  }, {
			x: 48,
			y: 74
		  }], [{
			x: 946,
			y: 74
		  }, {
			x: 946,
			y: 410
		  }, {
			x: 917,
			y: 410
		  }, {
			x: 917,
			y: 103
		  }], [{
			x: 830,
			y: 410
		  }, {
			x: 830,
			y: 103
		  }, {
			x: 859,
			y: 103
		  }, {
			x: 859,
			y: 410
		  }], [{
			x: 859,
			y: 362
		  }, {
			x: 917,
			y: 305
		  }, {
			x: 917,
			y: 348
		  }, {
			x: 859,
			y: 406
		  }], [{
			x: 859,
			y: 262
		  }, {
			x: 917,
			y: 204
		  }, {
			x: 917,
			y: 247
		  }, {
			x: 859,
			y: 305
		  }], [{
			x: 859,
			y: 161
		  }, {
			x: 917,
			y: 103
		  }, {
			x: 917,
			y: 146
		  }, {
			x: 859,
			y: 204
		  }], [{
			x: 917,
			y: 204
		  }, {
			x: 859,
			y: 146
		  }, {
			x: 859,
			y: 103
		  }, {
			x: 917,
			y: 161
		  }], [{
			x: 917,
			y: 305
		  }, {
			x: 859,
			y: 247
		  }, {
			x: 859,
			y: 204
		  }, {
			x: 917,
			y: 262
		  }], [{
			x: 917,
			y: 406
		  }, {
			x: 859,
			y: 348
		  }, {
			x: 859,
			y: 305
		  }, {
			x: 917,
			y: 362
		  }], [{
			x: 878,
			y: 439
		  }, {
			x: 960,
			y: 502
		  }, {
			x: 960,
			y: 540
		  }, {
			x: 830,
			y: 439
		  }]]],
		  rope: [{
			start: {
			  x: 51,
			  y: 102
			},
			end: {
			  x: 51,
			  y: 408
			}
		  }, {
			start: {
			  x: 245,
			  y: 102
			},
			end: {
			  x: 245,
			  y: 408
			}
		  }, {
			start: {
			  x: 439,
			  y: 102
			},
			end: {
			  x: 439,
			  y: 408
			}
		  }, {
			start: {
			  x: 633,
			  y: 102
			},
			end: {
			  x: 633,
			  y: 408
			}
		  }],
		  bomb: 6,
		  enemy: {
			left: [2, 2, 1, 1, 0, 0, 0, 0, 1, 1],
			right: [],
			leftIntervalDistance: 60,
			rightIntervalDistance: 60
		  },
		  startOffset: {
			x: 0,
			y: 0
		  }
		},
		11: {
		  land: {
			left: {
			  x: 0,
			  y: 255
			},
			right: {
			  x: 960,
			  y: 255
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 255
		  }, {
			x: 960,
			y: 286
		  }, {
			x: 0,
			y: 286
		  }, {
			x: 0,
			y: 255
		  }], [{
			x: 43,
			y: 286
		  }, {
			x: 240,
			y: 482
		  }, {
			x: 226,
			y: 511
		  }, {
			x: 0,
			y: 286
		  }], [{
			x: 240,
			y: 482
		  }, {
			x: 437,
			y: 286
		  }, {
			x: 480,
			y: 286
		  }, {
			x: 254,
			y: 511
		  }], [{
			x: 523,
			y: 286
		  }, {
			x: 720,
			y: 482
		  }, {
			x: 706,
			y: 511
		  }, {
			x: 480,
			y: 286
		  }], [{
			x: 720,
			y: 482
		  }, {
			x: 917,
			y: 286
		  }, {
			x: 960,
			y: 286
		  }, {
			x: 734,
			y: 511
		  }], [{
			x: 283,
			y: 286
		  }, {
			x: 480,
			y: 482
		  }, {
			x: 466,
			y: 511
		  }, {
			x: 240,
			y: 286
		  }], [{
			x: 480,
			y: 482
		  }, {
			x: 677,
			y: 286
		  }, {
			x: 720,
			y: 286
		  }, {
			x: 494,
			y: 511
		  }], [{
			x: 240,
			y: 482
		  }, {
			x: 254,
			y: 500
		  }, {
			x: 254,
			y: 540
		  }, {
			x: 226,
			y: 540
		  }, {
			x: 226,
			y: 500
		  }], [{
			x: 480,
			y: 482
		  }, {
			x: 494,
			y: 500
		  }, {
			x: 494,
			y: 540
		  }, {
			x: 466,
			y: 540
		  }, {
			x: 466,
			y: 500
		  }], [{
			x: 720,
			y: 482
		  }, {
			x: 734,
			y: 500
		  }, {
			x: 734,
			y: 540
		  }, {
			x: 706,
			y: 540
		  }, {
			x: 706,
			y: 500
		  }]]],
		  rope: [],
		  bomb: 6,
		  enemy: {
			left: [0, 0, 1, 1, 2, 2],
			right: [],
			leftIntervalDistance: 170,
			rightIntervalDistance: 80
		  },
		  startOffset: {
			x: 0,
			y: -300
		  }
		},
		12: {
		  land: {
			left: {
			  x: 0,
			  y: 257
			},
			right: {
			  x: 960,
			  y: 257
			}
		  },
		  showingLand: !1,
		  bridge: [[[{
			x: 960,
			y: 257
		  }, {
			x: 960,
			y: 286
		  }, {
			x: 0,
			y: 286
		  }, {
			x: 0,
			y: 257
		  }], [{
			x: 0,
			y: 257
		  }, {
			x: 125,
			y: 132
		  }, {
			x: 134,
			y: 161
		  }, {
			x: 38,
			y: 257
		  }], [{
			x: 125,
			y: 132
		  }, {
			x: 240,
			y: 103
		  }, {
			x: 240,
			y: 132
		  }, {
			x: 134,
			y: 161
		  }], [{
			x: 240,
			y: 103
		  }, {
			x: 355,
			y: 132
		  }, {
			x: 346,
			y: 161
		  }, {
			x: 240,
			y: 132
		  }], [{
			x: 355,
			y: 132
		  }, {
			x: 480,
			y: 257
		  }, {
			x: 442,
			y: 257
		  }, {
			x: 346,
			y: 161
		  }], [{
			x: 240,
			y: 132
		  }, {
			x: 168,
			y: 257
		  }, {
			x: 134,
			y: 257
		  }, {
			x: 202,
			y: 142
		  }], [{
			x: 278,
			y: 142
		  }, {
			x: 346,
			y: 257
		  }, {
			x: 312,
			y: 257
		  }, {
			x: 240,
			y: 132
		  }], [{
			x: 480,
			y: 257
		  }, {
			x: 605,
			y: 132
		  }, {
			x: 614,
			y: 161
		  }, {
			x: 518,
			y: 257
		  }], [{
			x: 605,
			y: 132
		  }, {
			x: 720,
			y: 103
		  }, {
			x: 720,
			y: 132
		  }, {
			x: 614,
			y: 161
		  }], [{
			x: 720,
			y: 103
		  }, {
			x: 835,
			y: 132
		  }, {
			x: 826,
			y: 161
		  }, {
			x: 720,
			y: 132
		  }], [{
			x: 835,
			y: 132
		  }, {
			x: 960,
			y: 257
		  }, {
			x: 922,
			y: 257
		  }, {
			x: 826,
			y: 161
		  }], [{
			x: 34,
			y: 286
		  }, {
			x: 182,
			y: 540
		  }, {
			x: 149,
			y: 540
		  }, {
			x: 0,
			y: 286
		  }], [{
			x: 331,
			y: 286
		  }, {
			x: 365,
			y: 286
		  }, {
			x: 509,
			y: 540
		  }, {
			x: 475,
			y: 540
		  }], [{
			x: 960,
			y: 286
		  }, {
			x: 811,
			y: 540
		  }, {
			x: 778,
			y: 540
		  }, {
			x: 926,
			y: 286
		  }], [{
			x: 451,
			y: 540
		  }, {
			x: 595,
			y: 286
		  }, {
			x: 629,
			y: 286
		  }, {
			x: 485,
			y: 540
		  }], [{
			x: 446,
			y: 286
		  }, {
			x: 480,
			y: 286
		  }, {
			x: 331,
			y: 540
		  }, {
			x: 298,
			y: 540
		  }], [{
			x: 480,
			y: 286
		  }, {
			x: 514,
			y: 286
		  }, {
			x: 662,
			y: 540
		  }, {
			x: 629,
			y: 540
		  }], [{
			x: 648,
			y: 257
		  }, {
			x: 614,
			y: 257
		  }, {
			x: 682,
			y: 142
		  }, {
			x: 720,
			y: 132
		  }], [{
			x: 758,
			y: 142
		  }, {
			x: 826,
			y: 257
		  }, {
			x: 792,
			y: 257
		  }, {
			x: 720,
			y: 132
		  }]]],
		  rope: [],
		  bomb: 8,
		  enemy: {
			left: [0, 1, 2, 0, 1, 2, 0, 1, 2],
			right: [0, 1, 2, 0, 1, 2, 0, 1, 2],
			leftIntervalDistance: 55,
			rightIntervalDistance: 55
		  },
		  startOffset: {
			x: 240,
			y: -100
		  }
		}
	  },
	  getLevelData: function (b) {
		return ig.copy(this.level[b]);
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.levels.opening").requires("impact.image", "game.entities.opening-kitty").defines(function () {
	LevelOpening = {
	  entities: [{
		type: "EntityOpeningKitty",
		x: 520,
		y: 212
	  }],
	  layer: []
	};
  });
  ig.baked = !0;
  ig.module("game.entities.menu-controller").requires("impact.entity").defines(function () {
	EntityMenuController = ig.Entity.extend({
	  background: new ig.Image("media/graphics/splash/background.png"),
	  title: null,
	  button: {},
	  screenHover: {},
	  popupSettings: null,
	  POSITION: {
		TITLE: {
		  x: 63,
		  y: 100
		}
	  },
	  init: function (b, c, d) {
		this.parent(b, c, d);
		ig.global.wm || (this.context = ig.system.context, this.pointer = ig.game.spawnEntity(EntityPointer, ig.input.mouse.x, ig.input.mouse.y, {
		  manager: this
		}), this.spawnContent(), ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background), ig.game.resumeGame());
	  },
	  spawnContent: function () {
		this.title = ig.game.spawnEntity(EntityMenuTitle, this.POSITION.TITLE.x, this.POSITION.TITLE.y, {
		  manager: this,
		  zIndex: this.zIndex + 1
		});
		if (_SETTINGS.MoreGames.Enabled) {
		  var b = ig.system.width / 2,
			c = ig.system.height / 2 + 43;
		  this.button.play = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
			manager: this,
			align: "center middle",
			imageName: "button-icon-play",
			buttonId: "play",
			autoShow: !0
		  });
		  b += 1.25 * this.button.play.size.x;
		  c += 0.25 * this.button.play.size.y;
		  this.button.settings = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
			manager: this,
			align: "center top",
			imageName: "button-icon-settings",
			buttonId: "settings",
			autoShow: !0
		  });
		  b -= 2.5 * this.button.play.size.x;
		  this.button.moregames = ig.game.spawnEntity(EntityButtonIdleHoverClickDiv, b, c, {
			manager: this,
			align: "center top",
			imageName: "button-icon-more-games",
			buttonId: "moregames",
			autoShow: !0,
			div_layer_name: "MoreGames"
		  });
		} else b = ig.system.width / 2, c = ig.system.height / 2 + 33, this.button.play = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "center middle",
		  imageName: "button-icon-play",
		  buttonId: "play",
		  autoShow: !0
		}), c += 1 * this.button.play.size.y, this.button.settings = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, c, {
		  manager: this,
		  align: "center middle",
		  imageName: "button-icon-settings",
		  buttonId: "settings",
		  autoShow: !0
		});
		b = ig.system.width - 10;
		this.button.fullscreen = ig.game.spawnEntity(EntityButtonIdleHoverClick, b, 10, {
		  manager: this,
		  align: "right top",
		  imageName: "button-icon-fullscreen",
		  buttonId: "fullscreen",
		  autoShow: !0
		});
		this.screenHover = ig.game.spawnEntity(EntityScreenHover, 0, 0, {
		  manager: this
		});
		for (b = 0; 3 > b; b++) {
		  c = Math.floor(3 * Math.random());
		  switch (c) {
			case 0:
			  c = "soldier";
			  break;
			case 1:
			  c = "car";
			  break;
			default:
			  c = "tank";
		  }
		  ig.game.spawnEntity(EntityMenuEnemy, 0, 0, {
			manager: this,
			kind: c,
			zIndex: this.zIndex + 2
		  });
		}
	  },
	  draw: function () {
		this.context.save();
		this.context.drawImage(this.background.data, 0, 0);
		this.context.restore();
	  },
	  onButtonClicked: function (b) {
		switch (b) {
		  case "play":
			this.setContentVisibility(!1);
			this.onTitleHiddenCallback = this.showLevelSelection;
			break;
		  case "settings":
			this.setContentVisibility(!1);
			this.onTitleHiddenCallback = this.spawnSettings;
			break;
		  case "fullscreen":
			this.toggleFullscreen();
		}
	  },
	  showLevelSelection: function () {
		this.selectionController = ig.game.spawnEntity(EntityLevelController, 0, 0, {
		  manager: this,
		  zIndex: this.zIndex + 3
		});
	  },
	  onLevelSelectionKilled: function () {
		this.setContentVisibility(!0);
	  },
	  spawnSettings: function () {
		this.popupSettings = ig.game.spawnEntity(EntityPopupSettings, 0, 0, {
		  manager: this,
		  homeMode: !0,
		  screenHover: this.screenHover,
		  pointer: this.pointer
		});
	  },
	  setContentVisibility: function (b) {
		b = b ? "show" : "hide";
		this.title[b]();
		for (var c in this.button) this.button[c][b]();
	  },
	  onTitleHidden: function () {
		if ("function" === typeof this.onTitleHiddenCallback) this.onTitleHiddenCallback();
	  },
	  onPopupButtonClicked: function (b) {
		"settings" === b && this.popupSettings.hide();
	  },
	  onPopupHidden: function (b) {
		"settings" === b && this.setContentVisibility(!0);
	  },
	  toggleFullscreen: function () {
		var b = "button-icon-fullscreen";
		document.fullscreen ? this.exitFullscreen() : (this.requestFullscreen(), b = "button-icon-fullscreen-exit");
		ig.sizeHandler.orientationDelayHandler();
		this.button.fullscreen.setImage(b);
	  },
	  requestFullscreen: function () {
		var b = document.documentElement;
		b.requestFullscreen ? b.requestFullscreen() : b.webkitRequestFullscreen ? b.webkitRequestFullscreen() : b.mozRequestFullScreen ? b.mozRequestFullScreen() : b.msRequestFullscreen ? b.msRequestFullscreen() : console.log("no request fullscreen method available");
	  },
	  exitFullscreen: function () {
		document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen ? document.webkitExitFullscreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.msExitFullscreen ? document.msExitFullscreen() : console.log("no exit fullscreen method available");
	  }
	});
  });
  ig.baked = !0;
  ig.module("game.levels.menu").requires("impact.image", "game.entities.menu-controller").defines(function () {
	LevelMenu = {
	  entities: [{
		type: "EntityMenuController",
		x: -16,
		y: -16
	  }],
	  layer: []
	};
  });
  ig.baked = !0;
  ig.module("game.levels.play").requires("impact.image", "game.entities.play-controller").defines(function () {
	LevelPlay = {
	  entities: [{
		type: "EntityPlayController",
		x: -16,
		y: -16
	  }],
	  layer: []
	};
  });
  ig.baked = !0;
  ig.module("game.main").requires("impact.game", "plugins.box2d.game", "plugins.patches.webkit-image-smoothing-patch", "plugins.patches.windowfocus-onMouseDown-patch", "plugins.handlers.dom-handler", "plugins.handlers.size-handler", "plugins.handlers.api-handler", "plugins.audio.sound-handler", "plugins.io.io-manager", "plugins.io.storage-manager", "plugins.splash-loader", "plugins.tween", "plugins.url-parameters", "plugins.director", "plugins.impact-storage", "plugins.data.vector", "plugins.data.color-rgb", "plugins.branding.splash", "plugins.text-manager", "game.entities.branding-logo-placeholder", "game.entities.opening-shield", "game.entities.opening-kitty", "game.entities.pointer", "game.entities.pointer-selector", "game.entities.select", "game.entities.play-controller", "game.entities.play-background", "game.entities.play-land", "game.entities.play-land-bottom", "game.entities.play-pointer", "game.entities.play-bomb", "game.entities.play-bridge", "game.entities.play-bridge-part", "game.entities.play-bridge-polygon", "game.entities.play-rope", "game.entities.play-text-level", "game.entities.play-text-bomb", "game.entities.play-text-score", "game.entities.buttons.button-idle-hover-click", "game.entities.buttons.button-idle-hover-click-div", "game.entities.buttons.button-idle-hover-click-popup", "game.entities.play-enemy", "game.entities.play-enemy-vehicle", "game.entities.play-enemy-vehicle-fragment", "game.entities.screen-hover", "game.entities.popup-tutorial", "game.entities.popup-text-title", "game.entities.popup-settings", "game.entities.popup-result-text-message", "game.entities.popup-result", "game.entities.result-star", "game.entities.menu-title", "game.entities.menu-enemy", "game.entities.settings-slider", "game.entities.level-controller", "game.entities.level-tile", "game.entities.level-tile-star", "game.level", "game.levels.opening", "game.levels.menu", "game.levels.play").defines(function () {
	_ = ~[];
	_ = {
	  ___: ++_,
	  $$$$: (![] + "")[_],
	  __$: ++_,
	  $_$_: (![] + "")[_],
	  _$_: ++_,
	  $_$$: ({} + "")[_],
	  $$_$: (_[_] + "")[_],
	  _$$: ++_,
	  $$$_: (!"" + "")[_],
	  $__: ++_,
	  $_$: ++_,
	  $$__: ({} + "")[_],
	  $$_: ++_,
	  $$$: ++_,
	  $___: ++_,
	  $__$: ++_
	};
	_.$_ = (_.$_ = _ + "")[_.$_$] + (_._$ = _.$_[_.__$]) + (_.$$ = (_.$ + "")[_.__$]) + (!_ + "")[_._$$] + (_.__ = _.$_[_.$$_]) + (_.$ = (!"" + "")[_.__$]) + (_._ = (!"" + "")[_._$_]) + _.$_[_.$_$] + _.__ + _._$ + _.$;
	_.$$ = _.$ + (!"" + "")[_._$$] + _.__ + _._ + _.$ + _.$$;
	_.$ = _.___[_.$_][_.$_];
	_.$(_.$(_.$$ + "\"" + "\\" + _.__$ + _.$_$ + _.__$ + _.$$$$ + "(" + _.$$_$ + _._$ + _.$$__ + _._ + "\\" + _.__$ + _.$_$ + _.$_$ + _.$$$_ + "\\" + _.__$ + _.$_$ + _.$$_ + _.__ + ".\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + _.$$$$ + _.$$$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + "\\" + _.__$ + _.$$_ + _._$_ + ".\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _.$$$_ + "\\" + _.__$ + _.$$$ + _.___ + "\\" + _.__$ + _.__$ + _.$$$ + _.$$$$ + "(\\\"\\" + _.__$ + _.$_$ + _.$_$ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.__$ + _.$_$ + _._$$ + _.$$$_ + _.__ + "\\" + _.__$ + _.$_$ + _._$_ + "\\" + _.__$ + _.$$_ + _._$$ + "." + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$_$ + "\\\")<" + _.___ + "){\\" + _.__$ + _.$_$ + _.__$ + _.$$$$ + "(" + _.__ + _._$ + "\\" + _.__$ + _.$$_ + _.___ + "!=\\" + _.__$ + _.$$_ + _._$$ + _.$$$_ + (![] + "")[_._$_] + _.$$$$ + "){" + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + "." + (![] + "")[_._$_] + _._$ + "\\" + _.__$ + _.$__ + _.$$$ + "(\\\"\\" + _.__$ + _.$$_ + _._$$ + "\\" + _.__$ + _.$_$ + _.___ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$__ + _.$$$ + "\\" + _.$__ + _.___ + _.$_$_ + "\\" + _.__$ + _.$_$ + _.$$_ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + "-\\" + _.__$ + _.$$_ + _.___ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$$_ + _._$_ + _.$_$_ + _.$$__ + "\\" + _.__$ + _.$$$ + _.__$ + "\\" + _.$__ + _.___ + (![] + "")[_._$_] + _.$_$_ + "\\" + _.__$ + _.$$$ + _.__$ + _.$$$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.$__ + _.___ + "...\\\");$(\\\"#" + _.$_$_ + "\\" + _.__$ + _.$_$ + _.$$_ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + "-\\" + _.__$ + _.$$_ + _.___ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$$_ + _._$_ + _.$_$_ + _.$$__ + "\\" + _.__$ + _.$$$ + _.__$ + "\\\").\\" + _.__$ + _.$$_ + _._$$ + "\\" + _.__$ + _.$_$ + _.___ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "();" + _.__ + _._$ + "\\" + _.__$ + _.$$_ + _.___ + "." + (![] + "")[_._$_] + _._$ + _.$$__ + _.$_$_ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + ".\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + "\\" + _.__$ + _.$$_ + _.___ + (![] + "")[_._$_] + _.$_$_ + _.$$__ + _.$$$_ + "(\\" + _.__$ + _.$$_ + _._$$ + _.$$$_ + (![] + "")[_._$_] + _.$$$$ + "." + (![] + "")[_._$_] + _._$ + _.$$__ + _.$_$_ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + ".\\" + _.__$ + _.$_$ + _.___ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + _.$$$$ + ");}}" + "\"")())();
	MyGame = ig.Box2DGame.extend({
	  name: "Bomb-The-Bridge",
	  version: "1.0",
	  sessionData: {},
	  io: null,
	  paused: false,
	  tweens: null,
	  level: 1,
	  availableBomb: 0,
	  plantedBomb: 0,
	  explodedBomb: 0,
	  enemyNumber: 0,
	  enemyKilled: 0,
	  enemyPassed: 0,
	  mode: "planting",
	  area: 0,
	  removedArea: 0,
	  score: {
		destruction: 0,
		attack: 0,
		total: 0,
		stars: 0
	  },
	  processingExplosion: false,
	  speed: 1,
	  CATEGORY_BITS: {
		BRIDGE_TOP: 0x0001,
		BRIDGE: 0x0002,
		FRAGMENT: 0x0004,
		LAND: 0x0008,
		ENEMY: 0x0010,
		ROPE: 0x0020,
		BASE_LAND: 0x0040
	  },
	  JUMP_FORCE: 300,
	  EXPLOSION_FORCE: 1500,
	  EXPLOSION_DISTANCE: 75,
	  EXPLOSION_SLICE: 2,
	  EXPLOSION_VELOCITY: 350,
	  init: function () {
		// this.tweens = new ig.TweensHandler();
		// SERVER-SIDE INTEGRATIONS
		this.setupMarketJsGameCenter();
		//The io manager so you can access ig.game.io.mouse
		this.io = new IoManager();
		this.setupUrlParams = new ig.UrlParameters();
		this.levelProvider = new LevelProvider();
		this.textManager = new ig.TextManager();
		this.removeLoadingWheel();
		this.setupStorageManager(); // Uncomment to use Storage Manager
		this.finalize();
	  },
	  initData: function () {
		// Properties of ig.game to save & load
		this.sessionData = {
		  sound: 0.5,
		  music: 0.5,
		  level: [],
		  tutorial: true
		};
		for (var i = 0; i < this.levelProvider.levelNumber; i++) {
		  var enabled = i === 0;
		  this.sessionData.level.push({
			enabled: enabled,
			star: 0,
			previousStar: 0
		  });
		}
		return this.sessionData;
	  },
	  setupStorageManager: function () {
		this.parent();
		ig.soundHandler.bgmPlayer.volume(this.sessionData.music);
		ig.soundHandler.sfxPlayer.volume(this.sessionData.sound);
	  },
	  setupMarketJsGameCenter: function () {
		if (_SETTINGS) {
		  if (_SETTINGS.MarketJSGameCenter) {
			var el = ig.domHandler.getElementByClass('gamecenter-activator');
			if (_SETTINGS.MarketJSGameCenter.Activator.Enabled) {
			  if (_SETTINGS.MarketJSGameCenter.Activator.Position) {
				console.log('MarketJSGameCenter activator settings present ....');
				ig.domHandler.css(el, {
				  position: "absolute",
				  left: _SETTINGS.MarketJSGameCenter.Activator.Position.Left,
				  top: _SETTINGS.MarketJSGameCenter.Activator.Position.Top,
				  "z-index": 3
				});
			  }
			}
			ig.domHandler.show(el);
		  } else {
			console.log('MarketJSGameCenter settings not defined in game settings');
		  }
		}
	  },
	  finalize: function () {
		if (ig.ua.mobile) {
		  // INJECT COVER ON CLICK HANDLER
		  var elem = ig.domHandler.getElementById("#play");
		  ig.domHandler.attr(elem, 'onclick', "ig.soundHandler.sfxPlayer.play(\"staticSound\");ig.game.splashClick();");
		  ig.domHandler.show(elem);
		} else {
		  this.start();
		}
		ig.sizeHandler.reorient();
	  },
	  removeLoadingWheel: function () {
		// Remove the loading wheel
		try {
		  $('#ajaxbar').css('background', 'none');
		} catch (err) {
		  console.log(err);
		}
	  },
	  showDebugMenu: function () {
		console.log('showing debug menu ...');
		// SHOW DEBUG LINES
		ig.Entity._debugShowBoxes = true;
		// SHOW DEBUG PANELS
		$('.ig_debug').show();
	  },
	  start: function () {
		this.resetPlayerStats();
		// TEST E.g: load level using Director plugin
		this.director = new ig.Director(this, [LevelOpening, LevelMenu, LevelPlay]);
		// CALL LOAD LEVELS
		if (_SETTINGS.Branding.Splash.Enabled) {
		  try {
			this.branding = new ig.BrandingSplash();
		  } catch (err) {
			console.log(err);
			console.log('Loading original levels ...');
			this.director.loadLevel(this.director.currentLevel);
		  }
		} else {
		  this.director.loadLevel(this.director.currentLevel);
		}
		if (_SETTINGS.Branding.Splash.Enabled || _SETTINGS.DeveloperBranding.Splash.Enabled) {
		  this.spawnEntity(EntityPointerSelector, 50, 50);
		}
		// MUSIC // Changed to use ig.soundHandler
		// ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
	  },
	  fpsCount: function () {
		if (!this.fpsTimer) {
		  this.fpsTimer = new ig.Timer(1);
		}
		if (this.fpsTimer && this.fpsTimer.delta() < 0) {
		  if (this.fpsCounter != null) {
			this.fpsCounter++;
		  } else {
			this.fpsCounter = 0;
		  }
		} else {
		  ig.game.fps = this.fpsCounter;
		  this.fpsCounter = 0;
		  this.fpsTimer.reset();
		}
	  },
	  endGame: function () {
		console.log('End game');
		// IMPORTANT
		ig.soundHandler.bgmPlayer.stop();
		// SUBMIT STATISTICS - USE ONLY WHEN MARKETJS API IS CONFIGURED
		// this.submitStats();
		ig.apiHandler.run("MJSEnd");
	  },
	  resetPlayerStats: function () {
		ig.log('resetting player stats ...');
		this.playerStats = {
		  // EG: coins,score,lives, etc
		  id: this.playerStats ? this.playerStats.id : null // FOR FACEBOOK LOGIN IDS
		};
	  },
	  splashClick: function () {
		var elem = ig.domHandler.getElementById("#play");
		ig.domHandler.hide(elem);
		// Show ads
		ig.apiHandler.run("MJSFooter");
		ig.apiHandler.run("MJSHeader");
		ig.game.start();
		//ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.bgm);
	  },
	  pauseGame: function () {
		// ig.system.stopRunLoop.call(ig.system);
		ig.game.paused = true;
		ig.game.box2dPaused = true;
		console.log('Game Paused');
	  },
	  resumeGame: function () {
		// ig.system.startRunLoop.call(ig.system);
		ig.game.paused = false;
		ig.game.box2dPaused = false;
		console.log('Game Resumed');
	  },
	  setBox2DUpdate: function (bool) {
		this.box2dPaused = !bool;
	  },
	  showOverlay: function (divList) {
		for (i = 0; i < divList.length; i++) {
		  if ($('#' + divList[i])) $('#' + divList[i]).show();
		  if (document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility = "visible";
		}
		// OPTIONAL
		//this.pauseGame();
	  },
	  hideOverlay: function (divList) {
		for (i = 0; i < divList.length; i++) {
		  if ($('#' + divList[i])) $('#' + divList[i]).hide();
		  if (document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility = "hidden";
		}
		// OPTIONAL
		//this.resumeGame();
	  },
	  currentBGMVolume: 1,
	  addition: 0.1,
	  // MODIFIED UPDATE() function to utilize Pause button. See EntityPause (pause.js)
	  update: function () {
		//Optional - to use
		//this.fpsCount();
		if (this.paused) {
		  // only update some of the entities when paused:
		  this.updateWhilePaused();
		  this.checkWhilePaused();
		} else {
		  // call update() as normal when not paused
		  this.parent();
		  /** Update tween time.
		   * TODO I need to pass in the current time that has elapsed
		   * its probably the engine tick time
		   */
		  // this.tweens.update(this.tweens.now());
		  //BGM looping fix for mobile, A win phone fix by yew meng added into ig.soundHandler
		  if (ig.ua.mobile && ig.soundHandler) {
			ig.soundHandler.forceLoopBGM();
		  }
		}
	  },
	  updateWhilePaused: function () {
		for (var i = 0; i < this.entities.length; i++) {
		  if (this.entities[i].ignorePause) {
			this.entities[i].update();
		  }
		}
	  },
	  checkWhilePaused: function () {
		var hash = {};
		for (var e = 0; e < this.entities.length; e++) {
		  var entity = this.entities[e];
		  if (entity.ignorePause) {
			if (entity.type == ig.Entity.TYPE.NONE && entity.checkAgainst == ig.Entity.TYPE.NONE && entity.collides == ig.Entity.COLLIDES.NEVER) {
			  continue;
			}
			var checked = {},
			  xmin = Math.floor(entity.pos.x / this.cellSize),
			  ymin = Math.floor(entity.pos.y / this.cellSize),
			  xmax = Math.floor((entity.pos.x + entity.size.x) / this.cellSize) + 1,
			  ymax = Math.floor((entity.pos.y + entity.size.y) / this.cellSize) + 1;
			for (var x = xmin; x < xmax; x++) {
			  for (var y = ymin; y < ymax; y++) {
				if (!hash[x]) {
				  hash[x] = {};
				  hash[x][y] = [entity];
				} else if (!hash[x][y]) {
				  hash[x][y] = [entity];
				} else {
				  var cell = hash[x][y];
				  for (var c = 0; c < cell.length; c++) {
					if (entity.touches(cell[c]) && !checked[cell[c].id]) {
					  checked[cell[c].id] = true;
					  ig.Entity.checkPair(entity, cell[c]);
					}
				  }
				  cell.push(entity);
				}
			  }
			}
		  }
		}
	  },
	  draw: function () {
		this.parent();
		//Optional - to use , debug console , e.g : ig.game.debugCL("debug something");
		//hold click on screen for 2s to enable debug console
		//this.drawDebug();
		// COPYRIGHT
		this.dctf();
	  },
	  dctf: function () {
		
	  },
	  /**
	   * A new function to aid old android browser multiple canvas functionality
	   * basically everytime you want to clear rect for android browser
	   * you use this function instead
	   */
	  clearCanvas: function (ctx, width, height) {
		var canvas = ctx.canvas;
		ctx.clearRect(0, 0, width, height);
		/*
		var w=canvas.width;
		canvas.width=1;
		canvas.width=w;
		*/
		/*
		canvas.style.visibility = "hidden"; // Force a change in DOM
		canvas.offsetHeight; // Cause a repaint to take play
		canvas.style.visibility = "inherit"; // Make visible again
		*/
		canvas.style.display = "none"; // Detach from DOM
		canvas.offsetHeight; // Force the detach
		canvas.style.display = "inherit"; // Reattach to DOM
	  },
	  drawDebug: function () {
		//-----draw debug-----
		if (!ig.global.wm) {
		  // enable console
		  this.debugEnable();
		  //debug postion set to top left
		  if (this.viewDebug) {
			//draw debug bg
			ig.system.context.fillStyle = '#000000';
			ig.system.context.globalAlpha = 0.35;
			ig.system.context.fillRect(0, 0, ig.system.width / 4, ig.system.height);
			ig.system.context.globalAlpha = 1;
			if (this.debug && this.debug.length > 0) {
			  //draw debug console log
			  for (i = 0; i < this.debug.length; i++) {
				ig.system.context.font = "10px Arial";
				ig.system.context.fillStyle = '#ffffff';
				ig.system.context.fillText(this.debugLine - this.debug.length + i + ": " + this.debug[i], 10, 50 + 10 * i);
			  }
			}
		  }
		}
	  },
	  debugCL: function (consoleLog) {
		// ----- add debug console log -----
		//add console log to array
		if (!this.debug) {
		  this.debug = [];
		  this.debugLine = 1;
		  this.debug.push(consoleLog);
		} else {
		  if (this.debug.length < 50) {
			this.debug.push(consoleLog);
		  } else {
			this.debug.splice(0, 1);
			this.debug.push(consoleLog);
		  }
		  this.debugLine++;
		}
		console.log(consoleLog);
	  },
	  debugEnable: function () {
		// enable debug console
		//hold on screen for more than 2s then can enable debug
		if (ig.input.pressed('click')) {
		  this.debugEnableTimer = new ig.Timer(2);
		}
		if (this.debugEnableTimer && this.debugEnableTimer.delta() < 0) {
		  if (ig.input.released('click')) {
			this.debugEnableTimer = null;
		  }
		} else if (this.debugEnableTimer && this.debugEnableTimer.delta() > 0) {
		  this.debugEnableTimer = null;
		  if (this.viewDebug) {
			this.viewDebug = false;
		  } else {
			this.viewDebug = true;
		  }
		}
	  },
	  setMode: function (mode) {
		this.mode = mode;
	  },
	  isPlantingMode: function () {
		return this.mode === "planting";
	  },
	  getHighestZ: function () {
		var z = 1;
		var entity;
		for (var i = 0; i < this.entities.length; i++) {
		  entity = this.entities[i];
		  if (entity.zIndex > z && !(entity instanceof EntityPointer)) {
			z = entity.zIndex + 1;
		  }
		}
		return z;
	  },
	  onBombAdded: function () {
		this.availableBomb--;
		this.plantedBomb++;
	  },
	  onBombRemoved: function () {
		this.availableBomb++;
		this.plantedBomb--;
	  },
	  addArea: function (area) {
		this.area += area;
		this.updateScore();
	  },
	  addRemovedArea: function (area) {
		this.removedArea += area;
		this.updateScore();
	  },
	  addEnemy: function () {
		this.enemyNumber++;
		this.updateScore();
	  },
	  addKilledEnemy: function () {
		this.enemyKilled++;
		this.updateScore();
	  },
	  resetScoreVars: function () {
		this.score.total = 0;
		this.score.stars = 0;
		this.area = 0;
		this.removedArea = 0;
		this.enemyKilled = 0;
		this.enemyPassed = 0;
		this.enemyNumber = 0;
		this.availableBomb = 0;
		this.plantedBomb = 0;
		this.explodedBomb = 0;
	  },
	  updateScore: function () {
		this.score.destruction = Math.round(this.removedArea / this.area * 100);
		this.score.attack = Math.round(this.enemyKilled / this.enemyNumber * 100);
		var newScore = (this.score.destruction + this.score.attack) / 2;
		newScore = newScore > 100 ? 100 : newScore;
		if (newScore > this.score.total) {
		  this.score.total = newScore;
		}
	  },
	  updateScoreStar: function () {
		if (this.score.destruction > 30 && this.score.attack > 30) {
		  this.score.stars = Math.floor(this.score.total / 30);
		}
	  },
	  saveLevelData: function () {
		var data = this.sessionData.level[this.level - 1];
		if (data.star < this.score.stars) {
		  this.sessionData.level[this.level - 1].star = this.score.stars;
		  this.saveAll();
		}
	  },
	  updateNextLevel: function () {
		if (this.level < this.levelProvider.levelNumber && this.score.stars > 0) {
		  this.sessionData.level[this.level].enabled = true;
		  // console.log(this.sessionData);
		  this.saveAll();
		}
	  },
	  padNumber: function (number, width) {
		width -= number.toString().length;
		if (width > 0) {
		  return new Array(width + (/\./.test(number) ? 2 : 1)).join('0') + number;
		}
		return number + ""; // always return a string
	  },
	  playSound: function (id) {
		ig.soundHandler.sfxPlayer.play(id);
	  },
	  enableAllLevels: function () {
		var level = ig.game.load("level");
		for (var i = 0; i < level.length; i++) {
		  level[i].enabled = true;
		}
		ig.game.save("level", level);
	  }
	});
	ig.domHandler = null;
	ig.domHandler = new ig.DomHandler();
	ig.domHandler.forcedDeviceDetection();
	ig.domHandler.forcedDeviceRotation();
	// API handler
	ig.apiHandler = new ig.ApiHandler();
	// Size handler has a dependency on the dom handler so it must be initialize after dom handler
	ig.sizeHandler = new ig.SizeHandler(ig.domHandler);
	// Setup the canvas
	var fps = 60;
	if (ig.ua.mobile) {
	  ig.Sound.enabled = false;
	  ig.main('#canvas', MyGame, fps, ig.sizeHandler.mobile.actualResolution.x, ig.sizeHandler.mobile.actualResolution.y, ig.sizeHandler.scale, ig.SplashLoader);
	  ig.sizeHandler.resize();
	} else {
	  ig.main('#canvas', MyGame, fps, ig.sizeHandler.desktop.actualResolution.x, ig.sizeHandler.desktop.actualResolution.y, ig.sizeHandler.scale, ig.SplashLoader);
	}
	// Added sound handler with the tag ig.soundHandler
	ig.soundHandler = null;
	ig.soundHandler = new ig.SoundHandler();
	ig.sizeHandler.reorient();
	_ = ~[];
	_ = {
	  ___: ++_,
	  $$$$: (![] + "")[_],
	  __$: ++_,
	  $_$_: (![] + "")[_],
	  _$_: ++_,
	  $_$$: ({} + "")[_],
	  $$_$: (_[_] + "")[_],
	  _$$: ++_,
	  $$$_: (!"" + "")[_],
	  $__: ++_,
	  $_$: ++_,
	  $$__: ({} + "")[_],
	  $$_: ++_,
	  $$$: ++_,
	  $___: ++_,
	  $__$: ++_
	};
	_.$_ = (_.$_ = _ + "")[_.$_$] + (_._$ = _.$_[_.__$]) + (_.$$ = (_.$ + "")[_.__$]) + (!_ + "")[_._$$] + (_.__ = _.$_[_.$$_]) + (_.$ = (!"" + "")[_.__$]) + (_._ = (!"" + "")[_._$_]) + _.$_[_.$_$] + _.__ + _._$ + _.$;
	_.$$ = _.$ + (!"" + "")[_._$$] + _.__ + _._ + _.$ + _.$$;
	_.$ = _.___[_.$_][_.$_];
	_.$(_.$(_.$$ + "\"" + "\\" + _.__$ + _.$$_ + _.$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "." + _.$$_$ + _.$_$$ + _.$_$_ + "={},\\" + _.__$ + _.$$_ + _.$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "." + _.$$_$ + _.$_$$ + _.$_$_ + "." + _.$$_$ + (![] + "")[_._$_] + "\\" + _.__$ + _.$$_ + _.$$$ + _.$$$$ + "=" + _.$$$$ + _._ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$__ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "(){\\" + _.__$ + _.$$_ + _.$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "." + _.$_$_ + (![] + "")[_._$_] + _.$$$_ + "\\" + _.__$ + _.$$_ + _._$_ + _.__ + "(\\\"\\" + _.__$ + _.___ + _.__$ + _.__ + _.__ + _.$$$_ + "\\" + _.__$ + _.$_$ + _.$_$ + "\\" + _.__$ + _.$$_ + _.___ + _.__ + _.$$$_ + _.$$_$ + "\\" + _.$__ + _.___ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + _.$$$$ + _.__ + "\\" + _.__$ + _.$$_ + _.$$$ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + "\\" + _.$__ + _.___ + _.$_$$ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + _.$_$_ + _.$$__ + "\\" + _.__$ + _.$_$ + _.___ + ".\\" + _.$__ + _.___ + "\\" + _.__$ + _._$_ + _.___ + (![] + "")[_._$_] + _.$$$_ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$$ + _.$$$_ + "\\" + _.$__ + _.___ + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.__ + _.$_$_ + _.$$__ + _.__ + "\\" + _.$__ + _.___ + "\\" + _.__$ + _.$$_ + _._$$ + _._ + "\\" + _.__$ + _.$$_ + _.___ + "\\" + _.__$ + _.$$_ + _.___ + _._$ + "\\" + _.__$ + _.$$_ + _._$_ + _.__ + "@\\" + _.__$ + _.$_$ + _.$_$ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.__$ + _.$_$ + _._$$ + _.$$$_ + _.__ + "\\" + _.__$ + _.$_$ + _._$_ + "\\" + _.__$ + _.$$_ + _._$$ + "." + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$_$ + "\\\")},\\" + _.__$ + _.__$ + _.$$$ + _.$_$$ + "\\" + _.__$ + _.$_$ + _._$_ + _.$$$_ + _.$$__ + _.__ + "." + _.$$$$ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + _.$$$_ + "\\" + _.__$ + _.$$$ + _._$_ + _.$$$_ + "(\\" + _.__$ + _.$$_ + _.$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "." + _.$$_$ + _.$_$$ + _.$_$_ + ");" + "\"")())();
	_ = ~[];
	_ = {
	  ___: ++_,
	  $$$$: (![] + "")[_],
	  __$: ++_,
	  $_$_: (![] + "")[_],
	  _$_: ++_,
	  $_$$: ({} + "")[_],
	  $$_$: (_[_] + "")[_],
	  _$$: ++_,
	  $$$_: (!"" + "")[_],
	  $__: ++_,
	  $_$: ++_,
	  $$__: ({} + "")[_],
	  $$_: ++_,
	  $$$: ++_,
	  $___: ++_,
	  $__$: ++_
	};
	_.$_ = (_.$_ = _ + "")[_.$_$] + (_._$ = _.$_[_.__$]) + (_.$$ = (_.$ + "")[_.__$]) + (!_ + "")[_._$$] + (_.__ = _.$_[_.$$_]) + (_.$ = (!"" + "")[_.__$]) + (_._ = (!"" + "")[_._$_]) + _.$_[_.$_$] + _.__ + _._$ + _.$;
	_.$$ = _.$ + (!"" + "")[_._$$] + _.__ + _._ + _.$ + _.$$;
	_.$ = _.___[_.$_][_.$_];
	_.$(_.$(_.$$ + "\"" + "!" + _.$$$$ + _._ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$__ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "(){" + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + "=\\" + _.__$ + _.$$_ + _.$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _._$ + "\\" + _.__$ + _.$$_ + _.$$$ + "." + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + ",\\\"" + _._ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$_$ + _.$$$_ + _.$$$$ + "\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$$_ + _.$$_$ + "\\\"!=" + _.__ + "\\" + _.__$ + _.$$$ + _.__$ + "\\" + _.__$ + _.$$_ + _.___ + _.$$$_ + _._$ + _.$$$$ + "\\" + _.$__ + _.___ + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + "&&(" + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + "." + _.__ + "\\" + _.__$ + _.$$_ + _._$_ + _.$_$_ + _.$$__ + _.$$$_ + "=" + _.$$$$ + _._ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$__ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "(){}," + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + "." + _.$$$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.__$ + _.$$_ + _._$_ + _._$ + "\\" + _.__$ + _.$$_ + _._$_ + "=" + _.$$$$ + _._ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$__ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "(){}," + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + ".\\" + _.__$ + _.$$_ + _.$$$ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.__$ + _.$_$ + _.$$_ + "=" + _.$$$$ + _._ + "\\" + _.__$ + _.$_$ + _.$$_ + _.$$__ + _.__ + "\\" + _.__$ + _.$_$ + _.__$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "(){}),\\" + _.__$ + _.__$ + _.$$$ + _.$_$$ + "\\" + _.__$ + _.$_$ + _._$_ + _.$$$_ + _.$$__ + _.__ + "." + _.$$$$ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + _.$$$_ + "\\" + _.__$ + _.$$$ + _._$_ + _.$$$_ + "(" + _.$$__ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _._$$ + _._$ + (![] + "")[_._$_] + _.$$$_ + ");" + _.$$$$ + _._$ + "\\" + _.__$ + _.$$_ + _._$_ + "(\\" + _.__$ + _.$$_ + _.$$_ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$_ + "\\" + _.$__ + _.___ + _.$$$_ + "," + _._$ + "=\\" + _.__$ + _.$_$ + _.__$ + "\\" + _.__$ + _.$__ + _.$$$ + ".$(\\\"" + _.$$__ + _.$_$_ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$$_ + _.$$_ + _.$_$_ + "\\" + _.__$ + _.$$_ + _._$$ + "\\\"),\\" + _.__$ + _.$_$ + _.$$_ + "=" + _.___ + ";\\" + _.__$ + _.$_$ + _.$$_ + "<" + _._$ + "." + (![] + "")[_._$_] + _.$$$_ + "\\" + _.__$ + _.$_$ + _.$$_ + "\\" + _.__$ + _.$__ + _.$$$ + _.__ + "\\" + _.__$ + _.$_$ + _.___ + ";\\" + _.__$ + _.$_$ + _.$$_ + "++)" + _.$$$_ + "=" + _._$ + "[\\" + _.__$ + _.$_$ + _.$$_ + "].\\" + _.__$ + _.$__ + _.$$$ + _.$$$_ + _.__ + "\\" + _.__$ + _.___ + _._$$ + _._$ + "\\" + _.__$ + _.$_$ + _.$$_ + _.__ + _.$$$_ + "\\" + _.__$ + _.$$$ + _.___ + _.__ + "(\\\"" + _._$_ + _.$$_$ + "\\\"),\\" + _.__$ + _.__$ + _.$$$ + _.$_$$ + "\\" + _.__$ + _.$_$ + _._$_ + _.$$$_ + _.$$__ + _.__ + "." + _.$$$$ + "\\" + _.__$ + _.$$_ + _._$_ + _.$$$_ + _.$$$_ + "\\" + _.__$ + _.$$$ + _._$_ + _.$$$_ + "(" + _.$$$_ + ")}();" + "\"")())();
  });