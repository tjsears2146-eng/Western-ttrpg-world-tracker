const STORAGE_KEY = "dustLedgerCampaignV1";

const PHASES = ["Morning", "Noon", "Evening", "Night"];

const seedCampaign = {
  name: "Mercy County",
  tick: 0,
  reputation: {
    Law: 0,
    Outlaw: 0,
    Church: 0,
    Folk: 0,
    Fear: 0,
    Legend: 0,
    Mercy: 0
  },
  nodes: [
    { id: "players", type: "faction", name: "The Posse", status: "active", attitude: 0, influence: 5, x: 50, y: 48, tags: ["player-facing", "legend-seed"], notes: "The player characters. The world keeps score, even when nobody says it out loud." },
    { id: "mercy", type: "place", name: "Town of Mercy", status: "active", attitude: 0, influence: 4, x: 50, y: 22, tags: ["settlement"], notes: "A dry little town with a church bell, a hanging tree, and too many debts." },
    { id: "red_jack", type: "npc", name: "Red Jack Harlow", status: "alive", attitude: -1, influence: 3, x: 25, y: 38, tags: ["outlaw", "killer", "useful"], notes: "A grinning bastard with blood under his nails. Not always lying, which makes him worse." },
    { id: "marshal_crow", type: "npc", name: "Marshal Elias Crow", status: "alive", attitude: 0, influence: 4, x: 70, y: 35, tags: ["law", "tired"], notes: "Old lawman with a bad hip and a worse temper. Wants peace, not justice theater." },
    { id: "widow_bell", type: "npc", name: "Widow Bell", status: "alive", attitude: 0, influence: 3, x: 76, y: 58, tags: ["grief", "church"], notes: "Her grief has teeth. The town listens when she whispers." },
    { id: "brother_amos", type: "npc", name: "Brother Amos", status: "alive", attitude: 0, influence: 3, x: 55, y: 68, tags: ["church", "healer"], notes: "Keeps the church doors open. Believes mercy is holy until mercy starts stacking bodies." },
    { id: "blackwater", type: "faction", name: "Blackwater Mining Co.", status: "active", attitude: 0, influence: 5, x: 16, y: 70, tags: ["company", "money", "rot"], notes: "Owns more men than land. Wants the old silver vein under Saint Harlan's Mission." },
    { id: "red_jacks_boys", type: "faction", name: "Red Jack's Boys", status: "active", attitude: -1, influence: 3, x: 13, y: 22, tags: ["outlaws"], notes: "A loose gang of killers, thieves, and cowards with just enough loyalty to be dangerous." },
    { id: "church", type: "faction", name: "Saint Harlan's Church", status: "active", attitude: 0, influence: 4, x: 57, y: 84, tags: ["faith", "folk"], notes: "Part chapel, part refuge, part rumor mill." },
    { id: "hanging_tree", type: "place", name: "The Hanging Tree", status: "active", attitude: 0, influence: 2, x: 36, y: 18, tags: ["public", "death"], notes: "Every town needs a place where it pretends killing is order." },
    { id: "bone_orchard", type: "place", name: "The Bone Orchard", status: "active", attitude: 0, influence: 2, x: 88, y: 82, tags: ["haunted", "bad-road"], notes: "Bleached cattle bones hang from mesquite. Folks say the dead point the way out, if they like you." },
    { id: "thomas_vale", type: "npc", name: "Thomas Vale", status: "alive", attitude: 0, influence: 2, x: 39, y: 76, tags: ["desperate", "powder-keg"], notes: "Looks like a victim. Might be. Might be the bullet somebody forgot to fire." }
  ],
  relationships: [
    { source: "players", target: "mercy", type: "watched by", strength: 1 },
    { source: "red_jack", target: "marshal_crow", type: "hunted by", strength: 4 },
    { source: "marshal_crow", target: "red_jack", type: "wants hanged", strength: 5 },
    { source: "widow_bell", target: "red_jack", type: "hates", strength: 5 },
    { source: "brother_amos", target: "widow_bell", type: "protects", strength: 3 },
    { source: "blackwater", target: "red_jacks_boys", type: "funds", strength: 3 },
    { source: "red_jack", target: "red_jacks_boys", type: "leads", strength: 4 },
    { source: "church", target: "mercy", type: "influences", strength: 4 },
    { source: "hanging_tree", target: "mercy", type: "scars", strength: 3 },
    { source: "thomas_vale", target: "blackwater", type: "owes", strength: 2 }
  ],
  rules: [
    {
      id: "save_red_jack",
      name: "Cut Red Jack Loose",
      if: { actionType: "npc_saved", target: "red_jack" },
      then: [
        { type: "attitude", node: "red_jack", amount: 4, reason: "Red Jack owes the posse his neck." },
        { type: "attitude", node: "marshal_crow", amount: -3, reason: "Crow sees mercy as sabotage." },
        { type: "attitude", node: "widow_bell", amount: -2, reason: "Widow Bell hears the rope was cut." },
        { type: "reputation", track: "Outlaw", amount: 3 },
        { type: "reputation", track: "Law", amount: -2 },
        { type: "reputation", track: "Legend", amount: 2 },
        { type: "rumor", text: "The strangers cut Red Jack loose beneath the hanging tree.", tone: "uneasy" },
        { type: "folklore", title: "The Rope-Cutters of Mercy", text: "Some call it mercy. Others say the posse loosed a curse with a knife." },
        { type: "schedule", delay: 3, eventType: "red_jack_chapel_robbery", title: "Red Jack robs Saint Harlan's Church" }
      ]
    },
    {
      id: "kill_red_jack",
      name: "Red Jack Put Down",
      if: { actionType: "npc_killed", target: "red_jack" },
      then: [
        { type: "status", node: "red_jack", status: "dead", reason: "Red Jack is dead." },
        { type: "attitude", node: "marshal_crow", amount: 3, reason: "Crow respects clean endings." },
        { type: "attitude", node: "widow_bell", amount: 4, reason: "Widow Bell can sleep for one night." },
        { type: "reputation", track: "Law", amount: 3 },
        { type: "reputation", track: "Outlaw", amount: -3 },
        { type: "reputation", track: "Fear", amount: 2 },
        { type: "folklore", title: "The Mercy Guns", text: "The posse did what the law promised and the town feared to watch." },
        { type: "schedule", delay: 2, eventType: "blackwater_hires_new_killer", title: "Blackwater hires a cleaner killer" }
      ]
    },
    {
      id: "save_thomas_vale",
      name: "Thomas Vale Survives",
      if: { actionType: "npc_saved", target: "thomas_vale" },
      then: [
        { type: "attitude", node: "thomas_vale", amount: 3, reason: "Thomas Vale owes his breath to the posse." },
        { type: "reputation", track: "Folk", amount: 2 },
        { type: "reputation", track: "Legend", amount: 1 },
        { type: "rumor", text: "The strangers pulled Thomas Vale back from the jaws of death.", tone: "hopeful" },
        { type: "folklore", title: "The Hands That Dragged Him Back", text: "Folks say the posse stole a man from death. Death may yet collect interest." },
        { type: "schedule", delay: 4, eventType: "thomas_vale_murders_pike", title: "Thomas Vale murders a deputy in panic" }
      ]
    },
    {
      id: "public_mercy",
      name: "Mercy in Public",
      if: { actionType: "public_mercy", target: "*" },
      then: [
        { type: "reputation", track: "Folk", amount: 1 },
        { type: "reputation", track: "Legend", amount: 1 },
        { type: "rumor", text: "The posse showed mercy where most men would have drawn iron.", tone: "warm" }
      ]
    },
    {
      id: "public_violence",
      name: "Blood in the Street",
      if: { actionType: "public_violence", target: "*" },
      then: [
        { type: "reputation", track: "Fear", amount: 2 },
        { type: "reputation", track: "Folk", amount: -1 },
        { type: "attitude", node: "brother_amos", amount: -1, reason: "Brother Amos hates seeing blood become theater." },
        { type: "rumor", text: "The posse left blood where children could see it.", tone: "grim" }
      ]
    },
    {
      id: "help_church",
      name: "Aid to Saint Harlan's",
      if: { actionType: "church_helped", target: "church" },
      then: [
        { type: "reputation", track: "Church", amount: 3 },
        { type: "attitude", node: "brother_amos", amount: 3, reason: "Brother Amos remembers help given without a price." },
        { type: "attitude", node: "widow_bell", amount: 1, reason: "Widow Bell hears the church was protected." },
        { type: "folklore", title: "Candle-Keepers", text: "The posse kept a little light burning when the frontier tried to snuff it out." }
      ]
    },
    {
      id: "help_outlaws",
      name: "Favor to Outlaws",
      if: { actionType: "outlaw_helped", target: "*" },
      then: [
        { type: "reputation", track: "Outlaw", amount: 2 },
        { type: "reputation", track: "Law", amount: -1 },
        { type: "attitude", node: "red_jacks_boys", amount: 2, reason: "Outlaws respect a useful kind of sinner." },
        { type: "rumor", text: "The posse drank from the outlaw cup and did not spit.", tone: "dangerous" }
      ]
    }
  ],
  scheduled: [],
  ripples: [],
  folklore: []
};

let campaign = loadCampaign();
let selectedNodeId = null;
let activeFilter = "all";

function loadCampaign() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(seedCampaign);
  try { return JSON.parse(stored); }
  catch { return structuredClone(seedCampaign); }
}

function saveCampaign() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(campaign));
  logSystem("Campaign saved locally.");
}

function resetCampaign() {
  if (!confirm("Reset the whole Dust Ledger world? This will overwrite local changes.")) return;
  campaign = structuredClone(seedCampaign);
  selectedNodeId = null;
  saveCampaign();
  render();
}

function getPhase() {
  return PHASES[campaign.tick % PHASES.length];
}

function tickLabel(tick = campaign.tick) {
  const day = Math.floor(tick / PHASES.length) + 1;
  const phase = PHASES[tick % PHASES.length];
  return `Day ${day}, ${phase}`;
}

function nodeById(id) {
  return campaign.nodes.find(n => n.id === id);
}

function clamp(value, min=-5, max=5) {
  return Math.max(min, Math.min(max, value));
}

function matchesRule(rule, action) {
  const cond = rule.if || {};
  const actionMatches = cond.actionType === action.actionType;
  const targetMatches = cond.target === "*" || cond.target === action.target;
  return actionMatches && targetMatches;
}

function fireAction(action) {
  const entry = {
    id: crypto.randomUUID(),
    tick: campaign.tick,
    title: action.description || `Action: ${action.actionType}`,
    details: [`Logged at ${tickLabel()}. Target: ${nodeById(action.target)?.name || action.target}. Public: ${action.public ? "yes" : "no"}.`],
    effects: []
  };

  const matched = campaign.rules.filter(rule => matchesRule(rule, action));
  if (matched.length === 0) {
    entry.effects.push("No trigger matched. The world noticed, but no rule fired.");
  }

  matched.forEach(rule => {
    entry.details.push(`Rule fired: ${rule.name}`);
    applyEffects(rule.then, entry);
  });

  campaign.ripples.unshift(entry);
  saveCampaign();
  render();
}

function applyEffects(effects, entry) {
  effects.forEach(effect => {
    if (effect.type === "attitude") {
      const n = nodeById(effect.node);
      if (!n) return;
      n.attitude = clamp((n.attitude || 0) + effect.amount);
      entry.effects.push(`${n.name} attitude ${signed(effect.amount)} → ${n.attitude}. ${effect.reason || ""}`);
    }

    if (effect.type === "status") {
      const n = nodeById(effect.node);
      if (!n) return;
      n.status = effect.status;
      entry.effects.push(`${n.name} is now ${effect.status}. ${effect.reason || ""}`);
    }

    if (effect.type === "reputation") {
      campaign.reputation[effect.track] = (campaign.reputation[effect.track] || 0) + effect.amount;
      entry.effects.push(`${effect.track} reputation ${signed(effect.amount)} → ${campaign.reputation[effect.track]}.`);
    }

    if (effect.type === "rumor") {
      const id = `rumor_${Date.now()}_${Math.floor(Math.random()*9999)}`;
      campaign.nodes.push({
        id,
        type: "rumor",
        name: shortName(effect.text),
        status: "active",
        attitude: 0,
        influence: 1,
        x: 45 + Math.random()*25,
        y: 40 + Math.random()*35,
        tags: [effect.tone || "rumor"],
        notes: effect.text
      });
      campaign.relationships.push({ source: id, target: "players", type: "about", strength: 2 });
      entry.effects.push(`Rumor created: “${effect.text}”`);
    }

    if (effect.type === "folklore") {
      campaign.folklore.unshift({
        id: crypto.randomUUID(),
        tick: campaign.tick,
        title: effect.title,
        text: effect.text
      });
      entry.effects.push(`Folklore updated: ${effect.title}.`);
    }

    if (effect.type === "schedule") {
      const scheduled = {
        id: crypto.randomUUID(),
        dueTick: campaign.tick + effect.delay,
        eventType: effect.eventType,
        title: effect.title,
        fired: false
      };
      campaign.scheduled.push(scheduled);
      entry.effects.push(`Scheduled: ${effect.title} at ${tickLabel(scheduled.dueTick)}.`);
    }
  });
}

function advanceTime() {
  campaign.tick += 1;
  const due = campaign.scheduled.filter(s => !s.fired && s.dueTick <= campaign.tick);
  due.forEach(s => {
    s.fired = true;
    fireScheduledEvent(s);
  });
  saveCampaign();
  render();
}

function fireScheduledEvent(scheduled) {
  const entry = {
    id: crypto.randomUUID(),
    tick: campaign.tick,
    title: `Scheduled Consequence: ${scheduled.title}`,
    details: [`The clock reached ${tickLabel()}.`],
    effects: []
  };

  if (scheduled.eventType === "red_jack_chapel_robbery") {
    applyEffects([
      { type: "reputation", track: "Church", amount: -3 },
      { type: "reputation", track: "Fear", amount: 2 },
      { type: "attitude", node: "brother_amos", amount: -3, reason: "The chapel was robbed by the man the posse saved." },
      { type: "attitude", node: "widow_bell", amount: -2, reason: "Widow Bell calls it proof mercy has a body count." },
      { type: "rumor", text: "Red Jack robbed Saint Harlan's after the posse cut him loose.", tone: "accusing" },
      { type: "folklore", title: "They Loosed the Curse", text: "The tale changed. They did not save a man. They opened a door and death walked through it." }
    ], entry);
  }

  if (scheduled.eventType === "blackwater_hires_new_killer") {
    applyEffects([
      { type: "reputation", track: "Fear", amount: 1 },
      { type: "attitude", node: "blackwater", amount: -2, reason: "Blackwater dislikes loose ends with good aim." },
      { type: "rumor", text: "Blackwater sent east for a quiet killer with clean gloves.", tone: "threat" },
      { type: "folklore", title: "A Grave With Interest", text: "Killing Red Jack ended one story and bought the posse a worse one on credit." }
    ], entry);
  }

  if (scheduled.eventType === "thomas_vale_murders_pike") {
    applyEffects([
      { type: "reputation", track: "Law", amount: -2 },
      { type: "reputation", track: "Folk", amount: -1 },
      { type: "reputation", track: "Fear", amount: 2 },
      { type: "attitude", node: "marshal_crow", amount: -2, reason: "Crow blames the posse for saving a man who turned killer." },
      { type: "status", node: "thomas_vale", status: "fugitive", reason: "Thomas Vale ran after killing a deputy in panic." },
      { type: "rumor", text: "Thomas Vale killed a deputy after the posse dragged him back from death.", tone: "bitter" },
      { type: "folklore", title: "Death Collects Interest", text: "The old women say death keeps books. The posse stole from the ledger and now the debt rides armed." }
    ], entry);
  }

  if (entry.effects.length === 0) entry.effects.push("No handler exists for this scheduled event yet.");
  campaign.ripples.unshift(entry);
}

function signed(n) { return n > 0 ? `+${n}` : `${n}`; }

function shortName(text) {
  const clean = text.replace(/[“”"]/g, "");
  return clean.length > 34 ? clean.slice(0, 31) + "…" : clean;
}

function logSystem(text) {
  campaign.ripples.unshift({
    id: crypto.randomUUID(),
    tick: campaign.tick,
    title: "System",
    details: [text],
    effects: []
  });
}

function render() {
  document.getElementById("currentTick").textContent = `Tick ${campaign.tick}`;
  document.getElementById("currentPhase").textContent = tickLabel();

  const repGrid = document.getElementById("reputationGrid");
  repGrid.innerHTML = "";
  Object.entries(campaign.reputation).forEach(([key, val]) => {
    const div = document.createElement("div");
    div.className = "rep-card";
    div.innerHTML = `<span>${key}</span><strong>${val}</strong>`;
    repGrid.appendChild(div);
  });

  const targetSelect = document.getElementById("targetNode");
  const oldTarget = targetSelect.value;
  targetSelect.innerHTML = campaign.nodes
    .filter(n => ["npc", "faction", "place"].includes(n.type))
    .map(n => `<option value="${n.id}">${escapeHtml(n.name)} — ${n.type}</option>`)
    .join("");
  if ([...targetSelect.options].some(o => o.value === oldTarget)) targetSelect.value = oldTarget;

  renderWeb();
  renderDetails();
  renderLogs();
}

function renderWeb() {
  const canvas = document.getElementById("webCanvas");
  canvas.innerHTML = "";

  const rect = canvas.getBoundingClientRect();
  const w = Math.max(rect.width, 300);
  const h = Math.max(rect.height, 500);

  const visibleNodes = campaign.nodes.filter(n => activeFilter === "all" || n.type === activeFilter);
  const visibleIds = new Set(visibleNodes.map(n => n.id));

  campaign.relationships
    .filter(r => visibleIds.has(r.source) && visibleIds.has(r.target))
    .forEach(r => {
      const a = nodeById(r.source);
      const b = nodeById(r.target);
      if (!a || !b) return;
      const x1 = a.x / 100 * w, y1 = a.y / 100 * h;
      const x2 = b.x / 100 * w, y2 = b.y / 100 * h;
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.sqrt(dx*dx + dy*dy);
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;
      const edge = document.createElement("div");
      edge.className = "edge";
      edge.dataset.type = r.type;
      edge.style.left = `${x1}px`;
      edge.style.top = `${y1}px`;
      edge.style.width = `${len}px`;
      edge.style.transform = `rotate(${angle}deg)`;
      canvas.appendChild(edge);
    });

  visibleNodes.forEach(n => {
    const div = document.createElement("div");
    div.className = `node ${n.type} ${n.status === "dead" ? "dead" : ""} ${selectedNodeId === n.id ? "selected" : ""}`;
    div.style.left = `${n.x}%`;
    div.style.top = `${n.y}%`;
    div.innerHTML = `<strong>${escapeHtml(n.name)}</strong><small>${escapeHtml(n.type)} · ${escapeHtml(n.status)}</small>`;
    div.addEventListener("click", () => {
      selectedNodeId = n.id;
      render();
    });
    canvas.appendChild(div);
  });
}

function renderDetails() {
  const box = document.getElementById("nodeDetails");
  const n = selectedNodeId ? nodeById(selectedNodeId) : null;
  if (!n) {
    box.textContent = "Tap a node on the web.";
    return;
  }
  const related = campaign.relationships
    .filter(r => r.source === n.id || r.target === n.id)
    .map(r => {
      const other = nodeById(r.source === n.id ? r.target : r.source);
      return `${r.source === n.id ? r.type : "is " + r.type + " by"} ${other?.name || "Unknown"} (${r.strength})`;
    });

  box.innerHTML = `
    <dl>
      <dt>Name</dt><dd>${escapeHtml(n.name)}</dd>
      <dt>Type</dt><dd>${escapeHtml(n.type)}</dd>
      <dt>Status</dt><dd>${escapeHtml(n.status)}</dd>
      <dt>Attitude</dt><dd>${n.attitude ?? 0}</dd>
      <dt>Influence</dt><dd>${n.influence ?? 0}</dd>
      <dt>Tags</dt><dd>${(n.tags||[]).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</dd>
      <dt>Notes</dt><dd>${escapeHtml(n.notes || "")}</dd>
      <dt>Links</dt><dd>${related.length ? related.map(escapeHtml).join("<br>") : "None"}</dd>
    </dl>
  `;
}

function renderLogs() {
  const rippleLog = document.getElementById("rippleLog");
  rippleLog.innerHTML = campaign.ripples.map(e => `
    <article class="log-entry">
      <h3>${escapeHtml(e.title)}</h3>
      <time>${tickLabel(e.tick)}</time>
      ${(e.details || []).map(d => `<p>${escapeHtml(d)}</p>`).join("")}
      ${(e.effects || []).map(d => `<p>• ${escapeHtml(d)}</p>`).join("")}
    </article>
  `).join("") || `<div class="log-entry"><p>No ripples yet. Go make the frontier worse.</p></div>`;

  const folkloreLog = document.getElementById("folkloreLog");
  folkloreLog.innerHTML = campaign.folklore.map(f => `
    <article class="log-entry">
      <h3>${escapeHtml(f.title)}</h3>
      <time>${tickLabel(f.tick)}</time>
      <p>${escapeHtml(f.text)}</p>
    </article>
  `).join("") || `<div class="log-entry"><p>No folklore yet.</p></div>`;

  const scheduleLog = document.getElementById("scheduleLog");
  scheduleLog.innerHTML = campaign.scheduled
    .sort((a,b) => a.dueTick - b.dueTick)
    .map(s => `
      <article class="log-entry">
        <h3>${escapeHtml(s.title)}</h3>
        <time>Due: ${tickLabel(s.dueTick)}</time>
        <p>Status: ${s.fired ? "Fired" : "Waiting"}</p>
      </article>
    `).join("") || `<div class="log-entry"><p>No delayed consequences queued.</p></div>`;
}

function exportCampaign() {
  const blob = new Blob([JSON.stringify(campaign, null, 2)], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `dust-ledger-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importCampaign(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      campaign = JSON.parse(reader.result);
      saveCampaign();
      render();
    } catch {
      alert("That file did not import cleanly.");
    }
  };
  reader.readAsText(file);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.getElementById("advanceTimeBtn").addEventListener("click", advanceTime);
document.getElementById("saveBtn").addEventListener("click", saveCampaign);
document.getElementById("resetBtn").addEventListener("click", resetCampaign);
document.getElementById("exportBtn").addEventListener("click", exportCampaign);
document.getElementById("importInput").addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) importCampaign(file);
});

document.getElementById("actionForm").addEventListener("submit", e => {
  e.preventDefault();
  const action = {
    actionType: document.getElementById("actionType").value,
    target: document.getElementById("targetNode").value,
    public: document.getElementById("isPublic").value === "true",
    description: document.getElementById("actionDescription").value.trim()
  };
  fireAction(action);
  document.getElementById("actionDescription").value = "";
});

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    render();
  });
});

window.addEventListener("resize", render);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

render();
