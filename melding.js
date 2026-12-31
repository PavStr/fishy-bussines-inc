// Builds a member message from the same public event feed as the front page.
// The row rules (visible, status, date) must match app.js.
(function () {
  const config = window.SITE_CONFIG.events;
  const DEFAULT_DAYS_AHEAD = 31;
  const $ = (id) => document.getElementById(id);
  const message = $("message");
  let events = [];

  $("details").addEventListener("change", compose);
  message.addEventListener("input", updateState);
  $("sms").addEventListener("click", () => {
    // "?&body=" is accepted by both iOS and Android.
    window.location.href = `sms:?&body=${encodeURIComponent(message.value)}`;
  });
  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      $("feedback").textContent = "Teksten er kopiert.";
    } catch {
      message.select();
      $("feedback").textContent = "Kunne ikke kopiere. Teksten er markert, så du kan kopiere den selv.";
    }
  });
  if (navigator.share) {
    $("share").hidden = false;
    $("share").addEventListener("click", () => {
      navigator.share({ text: message.value }).catch(() => {});
    });
  }

  updateState();
  load().catch(() => {
    $("status").textContent = "Kunne ikke hente arrangementer. Sjekk nettforbindelsen og åpne siden på nytt.";
  });

  async function load() {
    const response = await fetch(config.csvUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("Event feed request failed.");
    const today = isoToday();
    events = parseCsv(await response.text())
      .map((row) => ({
        date: isoDate(row.date),
        title: row.title,
        description: row.description,
        location: row.location,
        link: row.link,
        visible: ["", "yes", "ja", "true", "1", "x"].includes(row.visible.toLowerCase()),
        done: ["completed", "gjennomført", "fullført", "done"].includes(row.status.toLowerCase())
      }))
      .filter((event) => event.date >= today && event.title && event.visible && !event.done)
      .sort((a, b) => a.date.localeCompare(b.date));

    $("status").textContent = events.length ? "" : config.emptyMessage;
    const limit = new Date(`${today}T00:00:00Z`);
    limit.setUTCDate(limit.getUTCDate() + DEFAULT_DAYS_AHEAD);
    const lastDefault = limit.toISOString().slice(0, 10);

    events.forEach((event) => {
      event.selected = event.date <= lastDefault;
      const label = document.createElement("label");
      label.className = "choice";
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = event.selected;
      box.addEventListener("change", () => {
        event.selected = box.checked;
        compose();
      });
      const text = document.createElement("span");
      text.append(event.title, small(longDate(event.date)));
      const missing = [!event.location && "sted", !event.link && "lenke"].filter(Boolean);
      if (missing.length) text.append(small(`Mangler ${missing.join(" og ")} i arrangementslisten`, "missing"));
      label.append(box, text);
      $("events").append(label);
    });
    compose();
  }

  function compose() {
    const chosen = events.filter((event) => event.selected);
    const parts = chosen.map((event) =>
      [
        event.title,
        [longDate(event.date), event.location].filter(Boolean).join(", "),
        $("details").checked && event.description,
        event.link
      ].filter(Boolean).join("\n")
    );
    message.value = chosen.length
      ? ["Hei, sardin! Dette skjer i Mo i Rana Sardinerklubb:", ...parts, "Oppdatert oversikt: https://moirana.sk"].join("\n\n")
      : "";
    updateState();
  }

  function updateState() {
    const empty = !message.value.trim();
    ["sms", "share", "copy"].forEach((id) => { $(id).disabled = empty; });
    $("count").textContent = empty ? "" : `${message.value.length} tegn`;
    $("feedback").textContent = "";
  }

  function small(text, className) {
    const node = document.createElement("small");
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function isoToday() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: config.timezone, year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());
  }

  function isoDate(value) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const match = value.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
    return match ? `${match[3]}-${match[2].padStart(2, "0")}-${match[1].padStart(2, "0")}` : "";
  }

  function longDate(iso) {
    return new Intl.DateTimeFormat("nb-NO", {
      timeZone: "UTC", weekday: "long", day: "numeric", month: "long"
    }).format(new Date(`${iso}T00:00:00Z`));
  }

  function parseCsv(csv) {
    const rows = [[""]];
    let quoted = false;
    for (let i = 0; i < csv.length; i += 1) {
      const char = csv[i];
      const row = rows[rows.length - 1];
      if (char === '"') {
        if (quoted && csv[i + 1] === '"') { row[row.length - 1] += '"'; i += 1; }
        else quoted = !quoted;
      } else if (char === "," && !quoted) row.push("");
      else if (char === "\n" && !quoted) rows.push([""]);
      else if (char !== "\r") row[row.length - 1] += char;
    }
    const headers = rows.shift().map((header) => header.replace(/^\uFEFF/, "").trim().toLowerCase());
    const columns = ["date", "title", "description", "location", "link", "visible", "status"];
    return rows.map((row) =>
      Object.fromEntries(columns.map((name) => [name, (row[headers.indexOf(name)] || "").trim()]))
    );
  }
})();
