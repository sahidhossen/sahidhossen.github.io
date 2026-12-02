// sahid.mcp: a tiny, fully local "agent" that answers questions about Sahid's skills.
// No model, no network: questions are matched against the skill graph in skills.js,
// and the answer is played back like an agent calling tools.
(function () {
  'use strict';

  var D = window.SAHID;
  var NOW = D.now;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $log = document.getElementById('log');
  var $tools = document.getElementById('tools');
  var $meter = document.getElementById('meter');
  var $form = document.getElementById('ask-form');
  var $input = document.getElementById('ask');

  var calls = 0;
  var runId = 0;

  // ---------- matching ----------

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
  function has(text, alias) {
    var pattern = alias.indexOf('\\') !== -1 ? alias : escapeRe(alias);
    return new RegExp('(^|[^a-z0-9])' + pattern + '([^a-z0-9]|$)').test(text);
  }
  // Where an alias appears in the text, as [start, end), or null.
  function span(text, alias) {
    var pattern = alias.indexOf('\\') !== -1 ? alias : escapeRe(alias);
    var m = new RegExp('(^|[^a-z0-9])(' + pattern + ')(?=[^a-z0-9]|$)').exec(text);
    return m ? [m.index + m[1].length, m.index + m[1].length + m[2].length] : null;
  }
  // Items whose aliases appear in the text. A match that sits inside a longer
  // match is dropped, so "node.js" finds Node.js but not JavaScript ("js").
  function findAll(list, text) {
    var hits = [];
    list.forEach(function (item) {
      var best = null;
      item.aliases.forEach(function (a) {
        var s = span(text, a);
        if (s && (!best || s[1] - s[0] > best[1] - best[0])) best = s;
      });
      if (best) hits.push({ item: item, s: best });
    });
    return hits.filter(function (h) {
      return !hits.some(function (o) {
        return o !== h && o.s[0] <= h.s[0] && o.s[1] >= h.s[1] && (o.s[1] - o.s[0]) > (h.s[1] - h.s[0]);
      });
    }).map(function (h) { return h.item; });
  }
  function findTool(text) {
    var names = Object.keys(D.tools);
    for (var i = 0; i < names.length; i++) {
      if (D.tools[names[i]].keys.some(function (k) { return has(text, k); })) return names[i];
    }
    return null;
  }
  function years(skill) { return skill.since ? Math.max(1, NOW - skill.since) : null; }
  function yearsLabel(y) { return (y >= 10 ? '10+' : y + '+') + ' years'; }

  function card(skill, compact) {
    var y = years(skill);
    var places = [];
    skill.proof.forEach(function (p) { if (places.indexOf(p[0]) === -1) places.push(p[0]); });
    return {
      kind: 'card',
      name: skill.name,
      badge: skill.badge || (skill.level + (y ? ' · ' + yearsLabel(y) : '')),
      say: skill.say,
      approach: skill.approach || [],
      team: compact ? '' : (skill.team || ''),
      proof: skill.proof,
      related: compact ? [] : skill.related,
      receipt: 'found · ' + skill.level.toLowerCase() +
        (skill.since ? ' · since ' + skill.since : '') +
        (places.length ? ' · ' + places.length + (places.length === 1 ? ' source' : ' sources') : '')
    };
  }

  // ---------- planning: question -> sequence of transcript steps ----------

  function plan(question, tool) {
    var t = ' ' + question.toLowerCase() + ' ';
    var seq = [];

    if (tool) {
      var T = D.tools[tool];
      return { tool: tool, seq: [
        { kind: 'think', text: 'routing to ' + tool },
        { kind: 'call', text: 'sahid.' + tool + '({})' },
        { kind: 'result', text: T.result },
        { kind: 'agent', text: T.say }
      ] };
    }

    var known = findAll(D.skills, t).slice(0, 3);
    var unknown = findAll(D.unknown, t).slice(0, 2).map(function (u) {
      if (u.name !== 'Other') return u;
      var hit = u.aliases.filter(function (a) { return has(t, a); })[0] || 'that';
      return { name: hit.replace(/\\/g, ''), say: u.say };
    });
    var askYears = /how (many|long)|years|since when|how much experience/.test(t);

    if (known.length || unknown.length) {
      var names = known.map(function (s) { return s.name; }).concat(unknown.map(function (u) { return u.name; }));
      var multi = known.length > 1;
      seq.push({ kind: 'think', text: 'checking his experience with ' + names.join(', ') });
      known.forEach(function (s) {
        seq.push({ kind: 'call', text: 'sahid.lookup_skill({ skill: "' + s.name.toLowerCase() + '" })' });
        seq.push({ kind: 'receipt', text: card(s, multi).receipt });
      });
      unknown.forEach(function (u) {
        seq.push({ kind: 'call', text: 'sahid.lookup_skill({ skill: "' + u.name.toLowerCase() + '" })' });
        seq.push({ kind: 'receipt', text: 'not found in skill graph' });
      });
      if (multi) {
        seq.push({ kind: 'agent', text: 'Yes to ' + (known.length === 2 ? 'both' : 'all ' + known.length) + '. Here’s how each one shows up in his work:' });
      } else if (known.length === 1) {
        var one = known[0];
        var intro = one.intro || '';
        // A "how long" question on a skill whose intro doesn't mention the year gets the year up front.
        if (askYears && one.since && intro.indexOf(String(one.since)) === -1) {
          var rest = intro.replace(/^Yes[,.]\s*/, '');
          rest = rest.charAt(0).toUpperCase() + rest.slice(1);
          intro = 'Since ' + one.since + ', so ' + yearsLabel(years(one)) + '. ' + rest;
        }
        if (intro) seq.push({ kind: 'agent', text: intro.trim() });
      }
      known.forEach(function (s) { seq.push(card(s, multi)); });
      unknown.forEach(function (u) { seq.push({ kind: 'agent', text: u.say }); });
      if (multi) {
        var rel = [];
        known.forEach(function (s) {
          s.related.forEach(function (r) { if (rel.indexOf(r) === -1 && names.indexOf(r) === -1) rel.push(r); });
        });
        if (rel.length) seq.push({ kind: 'agent', text: 'Want to go deeper? Ask about ' + rel.slice(0, 3).join(', ') + '.' });
      }
      return { tool: known.length ? known[0].tool : null, seq: seq };
    }

    if (/hire|hiring|available|availability|contact|email|reach|freelance|job|open to/.test(t)) {
      return { tool: null, seq: [
        { kind: 'think', text: 'this needs the human' },
        { kind: 'call', text: 'sahid.contact({})' },
        { kind: 'result', text: '{\n  "email":    "sahidhossenbd@gmail.com",\n  "linkedin": "linkedin.com/in/sahidhossen",\n  "based_in": "Hamburg, Germany"\n}' },
        { kind: 'agent', text: 'The best route is email or LinkedIn. He answers faster than most APIs.' }
      ] };
    }

    if (/where|location|based|remote|relocat|germany|hamburg/.test(t)) {
      return { tool: null, seq: [
        { kind: 'call', text: 'sahid.whereami({})' },
        { kind: 'receipt', text: 'Hamburg, Germany' },
        { kind: 'agent', text: 'He’s based in Hamburg, Germany, and has also worked fully remote with a team in Singapore, so distributed teams are familiar territory.' }
      ] };
    }

    if (/strong|best at|favou?rite|main|primary|specialt|superpower|good at|expert/.test(t)) {
      var B = D.bestAt;
      return { tool: 'build_api', seq: [
        { kind: 'think', text: 'ranking skills by depth and evidence' },
        { kind: 'call', text: 'sahid.top_skills({ limit: 3 })' },
        { kind: 'receipt', text: B.receipt },
        { kind: 'agent', text: B.intro },
        card(B.card, false)
      ] };
    }

    var category = findTool(t);
    if (category) return plan(question, category);

    if (/who |who\?|about (him|sahid)|hello|hey|^ hi |intro|tell me about/.test(t)) {
      return { tool: null, seq: [
        { kind: 'think', text: 'reading server manifest' },
        { kind: 'call', text: 'sahid.whoami({})' },
        { kind: 'result', text: '{\n  "name":     "Sahid Hossen",\n  "role":     "Senior Software Engineer",\n  "years":    "10+",\n  "based_in": "Hamburg, Germany",\n  "domains":  ["aviation", "e-commerce", "SaaS"],\n  "skills":   ' + D.skills.length + '\n}' },
        { kind: 'agent', text: 'Sahid is a senior software engineer with over ten years of building products end to end: Go and Node.js services, React frontends, and the Kubernetes platform underneath. Ask me about any technology and I’ll explain how he has used it.' }
      ] };
    }

    return { tool: null, seq: [
      { kind: 'think', text: 'no skill or tool matches' },
      { kind: 'agent', text: 'I couldn’t find that in his skill graph. Try naming a technology, like Postgres, Kafka or Kubernetes, or ask the original model directly: sahidhossenbd@gmail.com.' }
    ] };
  }

  // ---------- rendering ----------

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function scroll() { $log.scrollTop = $log.scrollHeight; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, reduceMotion ? 0 : ms); }); }

  function add(node) {
    $log.insertBefore(node, cursor.parentNode === $log ? cursor : null);
    scroll();
    return node;
  }

  var cursor = el('span', 'cursor');
  cursor.setAttribute('aria-hidden', 'true');

  async function stream(node, text, id) {
    if (reduceMotion) { node.textContent = text; scroll(); return; }
    var words = text.split(' ');
    for (var i = 0; i < words.length; i++) {
      if (id !== runId) return;
      node.textContent += (i ? ' ' : '') + words[i];
      if (i % 3 === 0) scroll();
      await sleep(26);
    }
    scroll();
  }

  function askButton(label, question) {
    var b = el('button', 'pill', label);
    b.type = 'button';
    b.addEventListener('click', function () { run(question, null); });
    return b;
  }

  async function renderCard(c, id) {
    var root = el('article', 'card');
    var head = el('div', 'card-head');
    head.appendChild(el('h3', null, c.name));
    head.appendChild(el('span', 'badge', c.badge));
    root.appendChild(head);
    var say = el('p', 'card-say', '');
    root.appendChild(say);
    add(root);
    await stream(say, c.say, id);

    if (c.approach.length) {
      await sleep(280); if (id !== runId) return;
      var approach = el('div', 'card-section');
      approach.appendChild(el('p', 'card-label', 'HOW HE APPROACHES IT'));
      var chips = el('div', 'chips');
      c.approach.forEach(function (x) { chips.appendChild(el('span', 'chip', x)); });
      approach.appendChild(chips);
      root.appendChild(approach); scroll();
    }
    if (c.proof.length) {
      await sleep(320); if (id !== runId) return;
      var proof = el('div', 'card-section');
      proof.appendChild(el('p', 'card-label', 'WHAT THAT LOOKED LIKE'));
      c.proof.forEach(function (p) {
        var row = el('div', 'proof');
        row.appendChild(el('span', 'where', p[0]));
        row.appendChild(el('span', 'what', p[1]));
        proof.appendChild(row);
      });
      root.appendChild(proof); scroll();
    }
    if (c.team) {
      await sleep(320); if (id !== runId) return;
      var team = el('div', 'card-section team');
      team.appendChild(el('p', 'card-label', 'FOR YOUR TEAM'));
      team.appendChild(el('p', 'team-line', c.team));
      root.appendChild(team); scroll();
    }
    if (c.related.length) {
      await sleep(320); if (id !== runId) return;
      var next = el('div', 'next');
      next.appendChild(el('span', 'muted', 'Ask next'));
      c.related.forEach(function (r) { next.appendChild(askButton(r, 'What about ' + r + '?')); });
      root.appendChild(next); scroll();
    }
  }

  async function play(seq, id) {
    $log.appendChild(cursor);
    await sleep(380);
    for (var i = 0; i < seq.length; i++) {
      if (id !== runId) return;
      var s = seq[i];
      if (s.kind === 'think') {
        add(el('div', 'msg-think', s.text));
        await sleep(560);
      } else if (s.kind === 'call') {
        var call = el('div', 'msg-call', '→ tools/call ');
        call.appendChild(el('span', null, s.text));
        add(call);
        await sleep(340);
      } else if (s.kind === 'receipt') {
        add(el('div', 'msg-receipt', s.text));
        await sleep(360);
      } else if (s.kind === 'result') {
        add(el('pre', 'msg-result', s.text));
        await sleep(420);
      } else if (s.kind === 'agent') {
        var p = add(el('p', 'msg-agent', ''));
        await stream(p, s.text, id);
        await sleep(260);
      } else if (s.kind === 'card') {
        await renderCard(s, id);
        await sleep(260);
      }
    }
    if (id === runId && cursor.parentNode) cursor.parentNode.removeChild(cursor);
  }

  function setActive(tool) {
    Array.prototype.forEach.call($tools.children, function (b) {
      b.setAttribute('aria-pressed', b.dataset.tool === tool ? 'true' : 'false');
    });
  }

  function run(question, tool) {
    runId++;
    var id = runId;
    var p = plan(question, tool);
    calls++;
    $meter.textContent = calls + (calls === 1 ? ' call' : ' calls') + ' · 0 tokens billed · it’s a human';
    setActive(p.tool);
    $log.textContent = '';
    $log.appendChild(el('div', 'msg-user', tool ? 'Call ' + tool + '()' : question));
    play(p.seq, id);
  }

  // ---------- boot ----------

  var toolNames = Object.keys(D.tools);
  document.getElementById('tool-count').textContent = toolNames.length;
  toolNames.forEach(function (n) {
    var b = el('button', 'tool');
    b.type = 'button';
    b.dataset.tool = n;
    b.setAttribute('aria-pressed', 'false');
    b.appendChild(el('span', 'name', n + '()'));
    b.appendChild(el('span', 'desc', D.tools[n].desc));
    b.addEventListener('click', function () { run('Call ' + n + '()', n); });
    $tools.appendChild(b);
  });

  var $sugg = document.getElementById('suggestions');
  ['How long has he used Go?', 'Does he still use Node.js?', 'Kafka and Redis?', 'Does he know Rust?', 'What is he best at?']
    .forEach(function (q) { $sugg.appendChild(askButton(q, q)); });

  document.getElementById('hint').textContent =
    'skill graph: ' + D.skills.length + ' technologies from his work · answers run locally, nothing leaves your browser';

  $form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $input.value.trim();
    if (!v) return;
    $input.value = '';
    run(v, null);
  });

  run('Who is Sahid?', null);
})();
