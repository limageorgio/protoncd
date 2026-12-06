/* SST Training — Proton. Conteúdo cifrado (AES-256-GCM); a chave só é liberada por um registro válido. */
(function () {
  "use strict";

  var BUILD = "20261206154134";
  var LANGS = ["pt", "en", "fr", "zh"];
  var LANG_NAME = { pt: "Português", en: "English", fr: "Français", zh: "中文" };
  var VOICE = { pt: "pt-BR", en: "en-US", fr: "fr-FR", zh: "zh-CN" };
  var UI = {
    pt: { gTitle: "Área de treinamentos", gSub: "Acesso restrito a alunos e empresas cadastrados.", gLabel: "Código de registro", gBtn: "Entrar", gErr: "Registro não encontrado ou inválido.", gExp: "Registro expirado em ", gWait: "Verificando…", gNet: "Falha ao carregar os arquivos do treinamento.",
      lang1: "Idioma", lang2: "Comparar com", none: "— nenhum —", search: "Pesquisar…", logout: "Sair", courses: "Cursos", missing: "Conteúdo ainda não disponível neste idioma.", draft: "RASCUNHO — tradução ainda não revisada. Não usar em treinamento.", noRes: "Nenhum resultado.", welcomeT: "Bem-vindo", welcomeP: "Escolha um curso. Você pode estudar em um idioma ou em dois idiomas lado a lado, pesquisar em todo o conteúdo e praticar com exercícios de fixação.", credits: "Créditos das imagens", valid: "válido até ",
      home: "Início", open: "Abrir curso", top: "Topo", read: "lido", exercises: "exercícios", best: "melhor resultado", glossary: "Glossário técnico", glossaryP: "Termos de segurança e de elevadores em 4 idiomas. Toque em 🔊 para ouvir a pronúncia.", gsearch: "Filtrar termos…", all: "Todos", listen: "Ouvir",
      exTitle: "Exercícios de fixação", exHint: "Escolha uma alternativa. Estes exercícios são para estudo e não valem como avaliação oficial.", right: "Correto!", wrong: "Ainda não.", note: "Nota explicativa", correctIs: "Resposta correta", score: "Resultado", of: "de", retry: "Refazer exercícios", load: "Carga horária", mode: "Modalidade", trackA: "Trilha comum — todos os estrangeiros em campo", trackB: "Trilha técnica — elevadores", trackC: "Apoio e liderança", noVoice: "Áudio indisponível neste navegador.", themeDark: "Ativar tema escuro", themeLight: "Ativar tema claro" },
    en: { gTitle: "Training area", gSub: "Restricted to registered trainees and companies.", gLabel: "Registration code", gBtn: "Sign in", gErr: "Registration not found or invalid.", gExp: "Registration expired on ", gWait: "Checking…", gNet: "Could not load the training files.",
      lang1: "Language", lang2: "Compare with", none: "— none —", search: "Search…", logout: "Sign out", courses: "Courses", missing: "Content not yet available in this language.", draft: "DRAFT — translation not yet reviewed. Do not use for training.", noRes: "No results.", welcomeT: "Welcome", welcomeP: "Choose a course. You can study in one language or in two languages side by side, search all content and practise with review exercises.", credits: "Image credits", valid: "valid until ",
      home: "Home", open: "Open course", top: "Top", read: "read", exercises: "exercises", best: "best result", glossary: "Technical glossary", glossaryP: "Safety and elevator terms in 4 languages. Tap 🔊 to hear the pronunciation.", gsearch: "Filter terms…", all: "All", listen: "Listen",
      exTitle: "Review exercises", exHint: "Choose one answer. These exercises are for study and are not the official assessment.", right: "Correct!", wrong: "Not yet.", note: "Explanatory note", correctIs: "Correct answer", score: "Result", of: "of", retry: "Try again", load: "Duration", mode: "Format", trackA: "Common track — all foreign workers on site", trackB: "Technical track — elevators", trackC: "Support and leadership", noVoice: "Audio not available in this browser.", themeDark: "Switch to dark theme", themeLight: "Switch to light theme" },
    fr: { gTitle: "Espace formation", gSub: "Accès réservé aux stagiaires et entreprises enregistrés.", gLabel: "Code d'enregistrement", gBtn: "Entrer", gErr: "Enregistrement introuvable ou invalide.", gExp: "Enregistrement expiré le ", gWait: "Vérification…", gNet: "Impossible de charger les fichiers de la formation.",
      lang1: "Langue", lang2: "Comparer avec", none: "— aucune —", search: "Rechercher…", logout: "Quitter", courses: "Formations", missing: "Contenu pas encore disponible dans cette langue.", draft: "BROUILLON — traduction non encore révisée. Ne pas utiliser en formation.", noRes: "Aucun résultat.", welcomeT: "Bienvenue", welcomeP: "Choisissez une formation. Vous pouvez étudier dans une langue ou dans deux langues côte à côte, rechercher dans tout le contenu et vous entraîner avec des exercices de révision.", credits: "Crédits des images", valid: "valable jusqu'au ",
      home: "Accueil", open: "Ouvrir la formation", top: "Haut", read: "lu", exercises: "exercices", best: "meilleur résultat", glossary: "Glossaire technique", glossaryP: "Termes de sécurité et d'ascenseurs en 4 langues. Touchez 🔊 pour écouter la prononciation.", gsearch: "Filtrer les termes…", all: "Tous", listen: "Écouter",
      exTitle: "Exercices de révision", exHint: "Choisissez une réponse. Ces exercices servent à l'étude et ne constituent pas l'évaluation officielle.", right: "Correct !", wrong: "Pas encore.", note: "Note explicative", correctIs: "Bonne réponse", score: "Résultat", of: "sur", retry: "Recommencer", load: "Durée", mode: "Modalité", trackA: "Parcours commun — tous les travailleurs étrangers sur site", trackB: "Parcours technique — ascenseurs", trackC: "Soutien et encadrement", noVoice: "Audio indisponible dans ce navigateur.", themeDark: "Activer le thème sombre", themeLight: "Activer le thème clair" },
    zh: { gTitle: "培训专区", gSub: "仅限已登记的学员和企业访问。", gLabel: "登记码", gBtn: "进入", gErr: "未找到登记码或登记码无效。", gExp: "登记已于以下日期过期：", gWait: "正在验证…", gNet: "无法加载培训文件。",
      lang1: "语言", lang2: "对照语言", none: "— 无 —", search: "搜索…", logout: "退出", courses: "课程", missing: "该语言版本暂未提供。", draft: "草稿 — 译文尚未审校，不得用于培训。", noRes: "无结果。", welcomeT: "欢迎", welcomeP: "请选择课程。可以单语学习，也可以两种语言并排对照，可全文搜索，并通过巩固练习进行自测。", credits: "图片来源", valid: "有效期至 ",
      home: "首页", open: "打开课程", top: "顶部", read: "已读", exercises: "练习", best: "最佳成绩", glossary: "技术术语表", glossaryP: "四种语言的安全与电梯术语。点击 🔊 收听发音。", gsearch: "筛选术语…", all: "全部", listen: "收听",
      exTitle: "巩固练习", exHint: "请选择一个答案。本练习仅供学习，不作为正式考核。", right: "正确！", wrong: "还不对。", note: "解释说明", correctIs: "正确答案", score: "成绩", of: "/", retry: "重新练习", load: "学时", mode: "形式", trackA: "通用课程 — 所有在现场工作的外籍人员", trackB: "技术课程 — 电梯", trackC: "支持与管理", noVoice: "此浏览器不支持语音播放。", themeDark: "切换到深色主题", themeLight: "切换到浅色主题" }
  };

  var $ = function (id) { return document.getElementById(id); };
  var enc = new TextEncoder(), dec = new TextDecoder();
  var S = { ui: pickUi(), ck: null, info: null, catalog: null, cache: {}, course: null, l1: null, l2: "", view: "home" };

  function pickUi() {
    var saved = safeGet("sst_ui");
    if (saved && UI[saved]) return saved;
    var n = (navigator.language || "pt").slice(0, 2).toLowerCase();
    return UI[n] ? n : "pt";
  }
  function t(k, lg) { var u = UI[lg || S.ui] || UI.pt; return u[k] != null ? u[k] : UI.pt[k]; }
  function safeGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  // ---------- tema claro/escuro ----------
  function themeGet() {
    try { return localStorage.getItem("sst_theme") === "dark" ? "dark" : "light"; }
    catch (e) { return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  }
  function themeApply(mode, persist) {
    var dark = mode === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    if (persist) { try { localStorage.setItem("sst_theme", dark ? "dark" : "light"); } catch (e) {} }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0a0a0f" : "#f4f7fb");
    var label = t(dark ? "themeLight" : "themeDark");
    ["theme", "theme-gate"].forEach(function (id) {
      var b = $(id); if (!b) return;
      b.setAttribute("aria-pressed", dark ? "true" : "false");
      b.setAttribute("aria-label", label);
      b.setAttribute("title", label);
      var ic = b.querySelector(".theme-ic");
      if (ic) ic.textContent = dark ? "☀" : "☾";
    });
  }
  function themeToggle() { themeApply(themeGet() === "dark" ? "light" : "dark", true); }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function title(co, lg) { return co.titulo[lg || S.ui] || co.titulo.pt || co.id; }

  // ---------- carregamento e cripto ----------
  function loadScript(src) {
    return new Promise(function (ok, fail) {
      var sc = document.createElement("script");
      sc.src = location.protocol === "file:" ? src : src + "?v=" + BUILD;
      sc.onload = function () { sc.remove(); ok(); };
      sc.onerror = function () { sc.remove(); fail(new Error("net")); };
      document.head.appendChild(sc);
    });
  }
  function b64d(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function normCode(c) { return (c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  function gcmOpen(key, u) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, key, u.slice(12)); }

  async function unlock(code) {
    if (!window.__SST_ACCESS) await loadScript("access.js");
    var acc = window.__SST_ACCESS, c = normCode(code);
    var ls = b64d(acc.ls), cb = enc.encode(c), joined = new Uint8Array(ls.length + cb.length);
    joined.set(ls); joined.set(cb, ls.length);
    var lk = hex(await crypto.subtle.digest("SHA-256", joined)).slice(0, 32);
    var e = acc.e[lk];
    if (!e) throw new Error("bad");
    var base = await crypto.subtle.importKey("raw", cb, "PBKDF2", false, ["deriveKey"]);
    var kek = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64d(e.s), iterations: acc.iter, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    var info;
    try { info = JSON.parse(dec.decode(await gcmOpen(kek, b64d(e.d)))); } catch (x) { throw new Error("bad"); }
    var today = new Date().toISOString().slice(0, 10);
    if (info.validade && info.validade < today) { var er = new Error("exp"); er.date = info.validade; throw er; }
    S.ck = await crypto.subtle.importKey("raw", b64d(info.ck), { name: "AES-GCM" }, false, ["decrypt"]);
    delete info.ck;
    S.info = info;
    S.catalog = await getData("data/catalog.js");
    S.catalog.courses = S.catalog.courses.filter(function (co) { return info.cursos.indexOf("*") >= 0 || info.cursos.indexOf(co.id) >= 0; });
  }
  async function getData(path) {
    if (S.cache[path]) return S.cache[path];
    window.__SST_D = window.__SST_D || {};
    if (!window.__SST_D[path]) await loadScript(path);
    var obj = JSON.parse(dec.decode(await gcmOpen(S.ck, b64d(window.__SST_D[path]))));
    delete window.__SST_D[path];
    S.cache[path] = obj;
    return obj;
  }

  // ---------- registro na planilha (opcional) ----------
  function log(evento, dados) {
    var cfg = S.catalog && S.catalog.log;
    if (!cfg || !cfg.url) return;
    var body = { token: cfg.token, evento: evento, ref: S.info.ref, nome: S.info.nome, empresa: S.info.empresa, tipo: S.info.tipo,
      idioma: S.l1 || S.ui, build: S.catalog.build, quando: new Date().toISOString(), navegador: navigator.userAgent.slice(0, 120) };
    for (var k in dados) body[k] = dados[k];
    try { fetch(cfg.url, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }).catch(function () {}); } catch (e) {}
  }

  // ---------- tela de acesso ----------
  function paintGate() {
    document.documentElement.lang = S.ui === "zh" ? "zh-CN" : S.ui;
    themeApply(themeGet(), false);
    $("g-title").textContent = t("gTitle"); $("g-sub").textContent = t("gSub");
    $("g-label").textContent = t("gLabel"); $("g-btn").textContent = t("gBtn");
    var box = $("g-langs"); box.innerHTML = "";
    LANGS.forEach(function (lg) {
      var b = el("button", lg === S.ui ? "on" : "", LANG_NAME[lg]); b.type = "button"; b.lang = lg;
      b.onclick = function () { S.ui = lg; safeSet("sst_ui", lg); paintGate(); };
      box.appendChild(b);
    });
  }
  async function tryLogin(code, silent) {
    var btn = $("g-btn"), err = $("g-err");
    btn.disabled = true; btn.textContent = t("gWait"); err.textContent = "";
    try {
      await unlock(code);
      safeSet("sst_c", normCode(code));
      if (!silent || !safeGet("sst_logged")) { log("acesso", {}); safeSet("sst_logged", "1"); }
      startApp();
    } catch (x) {
      if (["bad", "exp", "net"].indexOf(x.message) < 0) console.error(x);
      safeSet("sst_c", null);
      if (!silent) err.textContent = x.message === "exp" ? t("gExp") + x.date : x.message === "net" ? t("gNet") : t("gErr");
      $("gate").hidden = false;
    } finally { btn.disabled = false; btn.textContent = t("gBtn"); }
  }

  // ---------- aplicação ----------
  function availLangs(co) { return LANGS.filter(function (lg) { return co && co.langs[lg]; }); }
  function startApp() {
    $("gate").hidden = true; $("app").hidden = false;
    paintWatermark();
    if (S.info.idioma && UI[S.info.idioma] && !safeGet("sst_ui")) S.ui = S.info.idioma;
    S.l1 = S.ui;
    paintHome();
  }
  function paintChrome() {
    document.documentElement.lang = S.ui === "zh" ? "zh-CN" : S.ui;
    themeApply(themeGet(), false);
    $("l-lang1").textContent = t("lang1"); $("l-lang2").textContent = t("lang2");
    $("q").placeholder = t("search"); $("logout").textContent = t("logout");
    $("who").textContent = (S.info.nome || "") + " · " + S.info.ref + " · " + t("valid") + S.info.validade;
    var langs = S.course ? availLangs(S.course) : LANGS;
    if (langs.indexOf(S.l1) < 0) S.l1 = langs[0];
    if (S.l2 && (langs.indexOf(S.l2) < 0 || S.l2 === S.l1)) S.l2 = "";
    fillSel($("lang1"), langs, S.l1, false);
    fillSel($("lang2"), langs.filter(function (l) { return l !== S.l1; }), S.l2, true);
    $("lang2").parentNode.hidden = S.view === "home";
  }
  function fillSel(sel, langs, val, allowNone) {
    sel.innerHTML = "";
    if (allowNone) sel.add(new Option(t("none"), ""));
    langs.forEach(function (lg) { var o = new Option(LANG_NAME[lg], lg); o.lang = lg; sel.add(o); });
    sel.value = val || "";
  }
  function readSet(cid) { return lsGet("sst_read_" + S.info.ref + "_" + cid, []); }
  function markRead(cid, id) {
    var r = readSet(cid); if (r.indexOf(id) >= 0) return; r.push(id);
    lsSet("sst_read_" + S.info.ref + "_" + cid, r);
    var a = document.querySelector('.toc a[data-id="' + id + '"]'); if (a) a.classList.add("done");
  }
  function scores(cid) { return lsGet("sst_ex_" + S.info.ref + "_" + cid, {}); }
  function courseStats(co) {
    var read = readSet(co.id).length, sc = scores(co.id), ok = 0, tot = 0;
    Object.keys(sc).forEach(function (k) { ok += sc[k].best; tot += sc[k].total; });
    return { read: read, ok: ok, tot: tot };
  }

  function paintSide() {
    var side = $("side"); side.innerHTML = "";
    var home = el("button", "home-btn" + (S.view === "home" ? " on" : ""), "⌂ " + t("home"));
    home.onclick = function () { paintHome(); closeSide(); }; side.appendChild(home);
    if (S.catalog.glossario) {
      var gb = el("button", "home-btn" + (S.view === "glossary" ? " on" : ""), "📖 " + t("glossary"));
      gb.onclick = function () { paintGlossary(); closeSide(); }; side.appendChild(gb);
    }
    side.appendChild(el("h3", "", t("courses")));
    S.catalog.courses.forEach(function (co) {
      var on = S.view === "course" && S.course && S.course.id === co.id;
      var wrap = el("div", "course" + (on ? " on" : ""));
      var b = el("button", "", title(co)); b.lang = S.ui;
      b.onclick = function () { openCourse(co.id); closeSide(); };
      wrap.appendChild(b);
      if (on && S.blocksL1) {
        var ul = el("ul", "toc"), done = readSet(co.id);
        S.blocksL1.forEach(function (bl) {
          if (!bl.h) return;
          var li = el("li"), a = el("a", done.indexOf(bl.id) >= 0 ? "done" : "", (bl.ex ? "✎ " : "") + bl.h);
          a.href = "#" + bl.id; a.lang = S.l1; a.setAttribute("data-id", bl.id);
          a.onclick = function (ev) { ev.preventDefault(); goBlock(bl.id); closeSide(); };
          li.appendChild(a); ul.appendChild(li);
        });
        wrap.appendChild(ul);
      }
      side.appendChild(wrap);
    });
    var cr = el("a", "link-btn side-credits", t("credits")); cr.href = "creditos.html"; cr.target = "_blank"; cr.rel = "noopener";
    side.appendChild(cr);
  }

  // ---------- início ----------
  var ICON = { A: "🦺", B: "🛗", C: "🧭" };
  function paintHome() {
    S.view = "home"; S.course = null; S.blocksL1 = null; paintChrome(); paintSide();
    var main = $("main"); main.innerHTML = "";
    var w = el("div", "welcome");
    w.appendChild(el("h1", "", t("welcomeT") + (S.info.nome ? ", " + S.info.nome : "")));
    w.appendChild(el("p", "", t("welcomeP")));
    var groups = {};
    S.catalog.courses.forEach(function (co) { var k = co.trilha || "B"; (groups[k] = groups[k] || []).push(co); });
    ["A", "B", "C"].forEach(function (k) {
      if (!groups[k]) return;
      w.appendChild(el("h2", "track", ICON[k] + " " + t("track" + k)));
      var grid = el("div", "cards");
      groups[k].forEach(function (co) { grid.appendChild(card(co)); });
      w.appendChild(grid);
    });
    if (S.catalog.glossario) {
      var g = el("button", "card card-gloss");
      g.append(el("div", "card-ic", "📖"), el("b", "", t("glossary")), el("small", "", t("glossaryP")), el("span", "go", t("open") + " →"));
      g.onclick = paintGlossary;
      var gg = el("div", "cards"); gg.appendChild(g); w.appendChild(gg);
    }
    main.appendChild(w); main.scrollTop = 0;
  }
  function card(co) {
    var c = el("button", "card"), st = courseStats(co);
    c.append(el("div", "card-ic", ICON[co.trilha || "B"]));
    var tt = el("b", "", title(co)); tt.lang = S.ui; c.appendChild(tt);
    var meta = [];
    if (co.carga && (co.carga[S.ui] || co.carga.pt)) meta.push(co.carga[S.ui] || co.carga.pt);
    if (co.modalidade && (co.modalidade[S.ui] || co.modalidade.pt)) meta.push(co.modalidade[S.ui] || co.modalidade.pt);
    c.appendChild(el("small", "", meta.join(" · ")));
    var chips = el("div", "chips");
    availLangs(co).forEach(function (lg) { var sp = el("span", "", LANG_NAME[lg] + (co.langs[lg].status !== "aprovado" ? " *" : "")); sp.lang = lg; chips.appendChild(sp); });
    c.appendChild(chips);
    if (st.read || st.tot) {
      var pr = el("div", "card-prog");
      if (st.read) pr.appendChild(el("span", "", "✓ " + st.read + " " + t("read")));
      if (st.tot) pr.appendChild(el("span", "", "✎ " + t("best") + ": " + st.ok + "/" + st.tot));
      c.appendChild(pr);
    }
    c.appendChild(el("span", "go", t("open") + " →"));
    c.onclick = function () { openCourse(co.id); };
    return c;
  }

  // ---------- curso ----------
  async function openCourse(id) {
    S.view = "course";
    S.course = S.catalog.courses.filter(function (c) { return c.id === id; })[0];
    paintChrome();
    await renderCourse();
    paintSide();
    log("curso", { curso: id });
  }
  async function renderCourse() {
    var co = S.course, main = $("main");
    var d1 = await getData(co.langs[S.l1].file);
    var d2 = S.l2 ? await getData(co.langs[S.l2].file) : null;
    S.blocksL1 = d1.blocks;
    var order = d1.blocks.map(function (b) { return b.id; });
    if (d2) d2.blocks.forEach(function (b) { if (order.indexOf(b.id) < 0) order.push(b.id); });
    var m1 = {}, m2 = {};
    d1.blocks.forEach(function (b) { m1[b.id] = b; });
    if (d2) d2.blocks.forEach(function (b) { m2[b.id] = b; });
    var cls = d2 ? "two" : "one", frag = document.createDocumentFragment();
    var drafts = [S.l1, S.l2].filter(function (l) { return l && co.langs[l].status !== "aprovado"; });
    if (drafts.length) frag.appendChild(el("div", "banner", t("draft") + " (" + drafts.map(function (l) { return LANG_NAME[l]; }).join(", ") + ")"));
    if (d2) {
      var hd = el("div", "cols-head two");
      [S.l1, S.l2].forEach(function (l) { hd.appendChild(el("div", "", LANG_NAME[l])); });
      frag.appendChild(hd);
    }
    order.forEach(function (id) {
      var row = el("div", "row " + cls); row.id = "b-" + id;
      row.appendChild(cell(m1[id], S.l1, id));
      if (d2) row.appendChild(cell(m2[id], S.l2, id));
      frag.appendChild(row);
    });
    main.innerHTML = ""; main.appendChild(frag); main.scrollTop = 0;
    main.querySelectorAll(".quiz").forEach(hydrateQuiz);
    if (S.obs) S.obs.disconnect();
    if ("IntersectionObserver" in window) {
      S.obs = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) markRead(co.id, en.target.id.slice(2)); });
      }, { root: main, threshold: 0.5 });
      main.querySelectorAll(".row").forEach(function (r) { S.obs.observe(r); });
    }
  }
  function cell(block, lang, id) {
    var c = el("div");
    c.lang = lang === "zh" ? "zh-CN" : lang;
    c.setAttribute("data-lang", lang); c.setAttribute("data-langname", LANG_NAME[lang]); c.setAttribute("data-block", id);
    if (block) { c.className = "cell"; c.innerHTML = block.html; }
    else { c.className = "cell missing"; c.textContent = t("missing", lang); }
    return c;
  }
  function goBlock(id, term) {
    var row = $("b-" + id); if (!row) return;
    row.scrollIntoView({ behavior: "smooth", block: "start" });
    row.classList.add("flash"); setTimeout(function () { row.classList.remove("flash"); }, 1800);
    if (term) markTerm(row, term);
  }
  function markTerm(root, term) {
    var re = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      if (n.parentNode.closest("svg,button")) return;
      if (!re.test(n.nodeValue)) return; re.lastIndex = 0;
      var span = document.createElement("span");
      span.innerHTML = n.nodeValue.replace(/[&<>]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch]; }).replace(re, "<mark>$&</mark>");
      n.parentNode.replaceChild(span, n);
    });
  }

  // ---------- exercícios de fixação ----------
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function hydrateQuiz(box) {
    var qs = JSON.parse(dec.decode(b64d(box.getAttribute("data-q"))));
    var cellEl = box.closest(".cell"), lang = cellEl.getAttribute("data-lang"), bid = cellEl.getAttribute("data-block");
    var state = { answered: 0, ok: 0, wrongs: [] };
    box.innerHTML = "";
    box.appendChild(el("p", "quiz-hint", t("exHint", lang)));
    qs.forEach(function (q, qi) {
      var qd = el("div", "q");
      var qt = el("div", "q-text"); qt.innerHTML = "<b>" + (qi + 1) + ".</b> " + q.q; qd.appendChild(qt);
      var opts = el("div", "opts"), fb = el("div", "fb"); fb.hidden = true;
      shuffle(q.o.map(function (o, i) { return i; })).forEach(function (oi) {
        var o = q.o[oi], b = el("button", "opt"); b.type = "button"; b.innerHTML = o.t;
        b.onclick = function () {
          if (qd.classList.contains("done")) return;
          qd.classList.add("done"); state.answered++;
          var right = q.o.filter(function (x) { return x.c; })[0];
          opts.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; });
          if (o.c) {
            state.ok++; b.classList.add("ok");
            fb.className = "fb ok"; fb.innerHTML = "<b>✔ " + t("right", lang) + "</b> " + (o.e || "");
          } else {
            state.wrongs.push(qi + 1);
            b.classList.add("ko");
            opts.querySelectorAll(".opt").forEach(function (x) { if (x.innerHTML === right.t) x.classList.add("ok"); });
            fb.className = "fb ko";
            fb.innerHTML = "<b>✘ " + t("wrong", lang) + "</b><div class='note'><span>" + t("note", lang) + ":</span> " + (o.e || "") +
              "</div><div class='note'><span>" + t("correctIs", lang) + ":</span> " + right.t + (right.e ? " — " + right.e.replace(/^(Correto|Correct|Exatamente|Exactly|Exactement|正确)[^\s]*\s*/, "") : "") + "</div>";
          }
          fb.hidden = false;
          if (state.answered === qs.length) finish();
        };
        opts.appendChild(b);
      });
      qd.append(opts, fb); box.appendChild(qd);
    });
    var res = el("div", "quiz-res"); res.hidden = true; box.appendChild(res);
    function finish() {
      var cid = S.course.id, all = scores(cid), prev = all[bid];
      all[bid] = { best: Math.max(state.ok, prev ? prev.best : 0), total: qs.length, last: state.ok };
      lsSet("sst_ex_" + S.info.ref + "_" + cid, all);
      res.innerHTML = "";
      res.appendChild(el("b", "", t("score", lang) + ": " + state.ok + " " + t("of", lang) + " " + qs.length + " (" + Math.round(100 * state.ok / qs.length) + "%)"));
      var again = el("button", "retry", "↻ " + t("retry", lang)); again.type = "button";
      again.onclick = function () { box.setAttribute("data-q", box.getAttribute("data-q")); hydrateQuiz(box); };
      res.appendChild(again); res.hidden = false;
      res.scrollIntoView({ behavior: "smooth", block: "nearest" });
      log("exercicio", { curso: cid, bloco: bid, idioma_ex: lang, acertos: state.ok, total: qs.length,
        percentual: Math.round(100 * state.ok / qs.length), erradas: state.wrongs.join(",") });
    }
  }

  // ---------- glossário ----------
  async function paintGlossary() {
    S.view = "glossary"; S.course = null; S.blocksL1 = null; paintChrome(); paintSide();
    var data = await getData(S.catalog.glossario), main = $("main");
    main.innerHTML = "";
    var w = el("div", "gloss");
    w.appendChild(el("h1", "", "📖 " + t("glossary")));
    w.appendChild(el("p", "muted", t("glossaryP")));
    var bar = el("div", "gloss-bar"), inp = el("input"); inp.type = "search"; inp.placeholder = t("gsearch"); inp.id = "gq";
    var cats = el("div", "gloss-cats"), cur = "";
    bar.append(inp, cats); w.appendChild(bar);
    var catNames = data.categorias;
    var allB = el("button", "on", t("all")); allB.type = "button"; allB.onclick = function () { cur = ""; setCat(allB); };
    cats.appendChild(allB);
    Object.keys(catNames).forEach(function (k) {
      var b = el("button", "", catNames[k][S.ui] || catNames[k].pt); b.type = "button";
      b.onclick = function () { cur = k; setCat(b); }; cats.appendChild(b);
    });
    function setCat(b) { cats.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); draw(); }
    var order = [S.ui].concat(LANGS.filter(function (l) { return l !== S.ui; }));
    var tbl = el("table", "gloss-t"), thead = el("thead"), trh = el("tr");
    order.forEach(function (lg) { var th = el("th", "", LANG_NAME[lg]); th.lang = lg; trh.appendChild(th); });
    thead.appendChild(trh); tbl.appendChild(thead);
    var tb = el("tbody"); tbl.appendChild(tb); w.appendChild(tbl); main.appendChild(w); main.scrollTop = 0;
    function draw() {
      var q = fold(inp.value); tb.innerHTML = "";
      data.termos.forEach(function (it) {
        if (cur && it.cat !== cur) return;
        if (q && fold([it.pt, it.en, it.fr, it.zh, it.py].join(" ")).indexOf(q) < 0) return;
        var tr = el("tr");
        order.forEach(function (lg) {
          var td = el("td"); td.lang = lg === "zh" ? "zh-CN" : lg;
          td.appendChild(el("span", "term", it[lg]));
          if (lg === "zh" && it.py) td.appendChild(el("small", "py", it.py));
          var sb = el("button", "say", "🔊"); sb.type = "button"; sb.title = t("listen");
          sb.setAttribute("data-say", it[lg]); sb.setAttribute("data-say-lang", VOICE[lg]);
          td.appendChild(sb); tr.appendChild(td);
        });
        tb.appendChild(tr);
      });
      if (!tb.children.length) { var tr = el("tr"), td = el("td", "muted", t("noRes")); td.colSpan = 4; tr.appendChild(td); tb.appendChild(tr); }
    }
    inp.oninput = draw; draw();
  }

  // ---------- áudio ----------
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".say"); if (!b) return;
    if (!("speechSynthesis" in window)) { alertSoft(t("noVoice")); return; }
    var u = new SpeechSynthesisUtterance(b.getAttribute("data-say"));
    u.lang = b.getAttribute("data-say-lang") || "pt-BR"; u.rate = 0.9;
    var vs = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.replace("_", "-").toLowerCase().indexOf(u.lang.toLowerCase().slice(0, 2)) === 0; });
    var exact = vs.filter(function (v) { return v.lang.replace("_", "-").toLowerCase() === u.lang.toLowerCase(); });
    if (exact[0] || vs[0]) u.voice = exact[0] || vs[0];
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    b.classList.add("playing"); u.onend = function () { b.classList.remove("playing"); };
  });
  function alertSoft(msg) { var d = el("div", "toast", msg); document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2500); }

  // ---------- pesquisa ----------
  function fold(s) { return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  async function search(q) {
    var box = $("results"), raw = q.trim();
    if (raw.length < 2 && !/[一-鿿]/.test(raw)) { box.hidden = true; return; }
    var terms = fold(raw).split(/\s+/).filter(Boolean), langs = [S.l1, S.l2].filter(Boolean), hits = [];
    for (var i = 0; i < S.catalog.courses.length; i++) {
      var co = S.catalog.courses[i];
      for (var j = 0; j < langs.length; j++) {
        var lg = langs[j]; if (!co.langs[lg]) continue;
        var data = await getData(co.langs[lg].file);
        data.blocks.forEach(function (b) {
          var hay = fold(b.txt), score = 0;
          for (var k = 0; k < terms.length; k++) { if (hay.indexOf(terms[k]) < 0) return; score += 1; }
          if (fold(b.h).indexOf(terms[0]) >= 0) score += 2;
          var pos = hay.indexOf(terms[0]), st = Math.max(0, pos - 60);
          hits.push({ co: co, lg: lg, b: b, score: score, snip: (st ? "…" : "") + b.txt.slice(st, st + 160) + "…" });
        });
      }
    }
    hits.sort(function (a, b) { return b.score - a.score; });
    box.innerHTML = "";
    if (!hits.length) { var p = el("p", "muted", t("noRes")); p.style.padding = "10px"; box.appendChild(p); }
    hits.slice(0, 30).forEach(function (h) {
      var b = el("button", "res"); b.lang = h.lg;
      b.append(el("b", "", h.b.h || h.b.id), el("small", "", title(h.co) + " · " + LANG_NAME[h.lg]), el("p", "", h.snip));
      b.onclick = async function () {
        box.hidden = true;
        if (S.view !== "course" || !S.course || S.course.id !== h.co.id) await openCourse(h.co.id);
        goBlock(h.b.id, raw.split(/\s+/)[0]);
      };
      box.appendChild(b);
    });
    box.hidden = false;
  }

  // ---------- proteção contra cópia (dissuasão + rastreio) ----------
  function paintWatermark() {
    var cv = document.createElement("canvas"); cv.width = 420; cv.height = 220;
    var g = cv.getContext("2d"); g.translate(210, 110); g.rotate(-0.42);
    g.fillStyle = "#0b1b44"; g.font = "600 15px Segoe UI, Arial, sans-serif"; g.textAlign = "center";
    var stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    g.fillText((S.info.nome || "") + " · " + S.info.ref, 0, -8);
    g.fillText("PROTON SST · " + stamp, 0, 14);
    $("wm").style.backgroundImage = "url(" + cv.toDataURL() + ")";
  }
  function isField(e) { return e.target && (e.target.id === "q" || e.target.id === "gq"); }
  ["copy", "cut", "contextmenu", "dragstart", "selectstart"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if ($("app").hidden || isField(e)) return; e.preventDefault(); });
  });
  document.addEventListener("keydown", function (e) {
    if ($("app").hidden) return;
    var k = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ["p", "s", "u", "c", "a"].indexOf(k) >= 0 && !isField(e)) e.preventDefault();
    if (k === "escape") $("results").hidden = true;
  });

  // ---------- eventos ----------
  function closeSide() { $("side").classList.remove("open"); }
  $("gate-form").addEventListener("submit", function (e) { e.preventDefault(); tryLogin($("g-code").value, false); });
  $("lang1").onchange = async function () {
    S.l1 = this.value; S.ui = S.l1; safeSet("sst_ui", S.ui);
    if (S.view === "course") { paintChrome(); await renderCourse(); paintSide(); }
    else if (S.view === "glossary") paintGlossary(); else paintHome();
  };
  $("lang2").onchange = async function () { S.l2 = this.value; if (S.view === "course") await renderCourse(); };
  var qt; $("q").addEventListener("input", function () { var v = this.value; clearTimeout(qt); qt = setTimeout(function () { search(v); }, 220); });
  $("q").addEventListener("focus", function () { if (this.value) search(this.value); });
  document.addEventListener("click", function (e) { if (!$("results").contains(e.target) && e.target.id !== "q") $("results").hidden = true; });
  $("theme").onclick = themeToggle;
  $("theme-gate").onclick = themeToggle;
  $("logout").onclick = function () { safeSet("sst_c", null); safeSet("sst_logged", null); location.reload(); };
  $("menu-btn").onclick = function () { $("side").classList.toggle("open"); };
  var tb = el("button", "totop", "↑"); tb.id = "totop"; tb.hidden = true;
  tb.onclick = function () { $("main").scrollTo({ top: 0, behavior: "smooth" }); };
  document.body.appendChild(tb);
  $("main").addEventListener("scroll", function () { tb.hidden = $("app").hidden || this.scrollTop < 600; });

  // ---------- início ----------
  if (!window.crypto || !crypto.subtle) { document.body.textContent = "Navegador sem suporte a criptografia. Use um navegador atualizado (Chrome, Edge, Firefox)."; return; }
  paintGate();
  var saved = safeGet("sst_c");
  if (saved) tryLogin(saved, true); else $("gate").hidden = false;
})();
