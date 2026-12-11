// Front desk / doctor screen: register, call, complete, and a live list of today's appointments.
import { api } from "../shared/api.js";
import { connectLive } from "../shared/socket.js";
import { escapeHtml, maskMobile, timeOf, longDate, STATUS_LABEL } from "../shared/format.js";
import { hydrateIcons, icon } from "../shared/icons.js";

const $ = (sel) => document.querySelector(sel);
const state = { rows: [], current: null, filter: "all", freshId: null };

const form = $("#register-form");
const nameInput = $("#patientName");
const mobileInput = $("#mobile");

// ---------- rendering ----------

function render() {
  renderServing();
  renderCounts();
  renderRows();
}

function renderServing() {
  const box = $("#serving");
  const c = state.current;
  const waiting = state.rows.filter((r) => r.status === "waiting");
  if (c) {
    box.innerHTML = `
      <div class="serving-token">${escapeHtml(c.appointmentNo)}</div>
      <div>
        <div class="serving-name">${escapeHtml(c.patientName)}</div>
        <div class="serving-meta">Called at ${escapeHtml(timeOf(c.calledAt))}</div>
      </div>`;
  } else {
    box.innerHTML = `<div class="serving-idle"><strong>No one is being seen</strong>${
      waiting.length ? `${waiting.length} waiting. Next up: ${escapeHtml(waiting[0].appointmentNo)}` : "The waiting list is empty."}</div>`;
  }
  $("#again-btn").disabled = !c;
  $("#complete-btn").disabled = !c;
  $("#next-btn").disabled = waiting.length === 0;
}

function renderCounts() {
  const counts = { all: state.rows.length, waiting: 0, called: 0, completed: 0 };
  for (const r of state.rows) counts[r.status] = (counts[r.status] ?? 0) + 1;
  document.querySelectorAll("[data-count]").forEach((el) => { el.textContent = counts[el.dataset.count]; });
}

function renderRows() {
  const rows = state.filter === "all" ? state.rows : state.rows.filter((r) => r.status === state.filter);
  const empty = $("#empty");
  empty.hidden = rows.length > 0;
  if (!rows.length) {
    const filtered = state.rows.length > 0;
    $("#empty-title").textContent = filtered ? `No ${STATUS_LABEL[state.filter].toLowerCase()} appointments` : "No appointments yet today";
    $("#empty-sub").textContent = filtered ? "Choose another filter to see the rest of today’s list." : "Register the first patient on the left. They’ll get number A-001.";
  }

  $("#rows").innerHTML = rows.map((r) => {
    const classes = [`is-${r.status}`, String(r.id) === String(state.freshId) ? "is-fresh" : ""].join(" ");
    const action = r.status === "waiting"
      ? `<button class="btn btn-primary btn-sm" data-action="call" data-id="${r.id}">${icon("megaphone")} Call</button>`
      : r.status === "called"
        ? `<button class="btn btn-success btn-sm" data-action="complete" data-id="${r.id}">${icon("check")} Complete</button>`
        : "";
    const options = Object.entries(STATUS_LABEL)
      .map(([value, label]) => `<option value="${value}" ${value === r.status ? "selected" : ""}>${label}</option>`).join("");
    return `<tr class="${classes}">
      <td class="cell-no">${escapeHtml(r.appointmentNo)}</td>
      <td class="cell-name">${escapeHtml(r.patientName)}</td>
      <td class="cell-mobile">${escapeHtml(maskMobile(r.mobile))}</td>
      <td class="cell-time">${escapeHtml(timeOf(r.createdAt))}</td>
      <td class="cell-status"><span class="badge badge-${r.status}">${STATUS_LABEL[r.status]}</span></td>
      <td class="cell-actions"><div class="row-actions">${action}
        <label class="sr-only" for="st-${r.id}">Change status of ${escapeHtml(r.appointmentNo)}</label>
        <select class="status-select" id="st-${r.id}" data-action="status" data-id="${r.id}">${options}</select>
      </div></td>
    </tr>`;
  }).join("");
}

// ---------- data ----------

async function refresh() {
  const [rows, current] = await Promise.all([api.today(), api.current()]);
  state.rows = rows;
  state.current = current;
  render();
}

// Run an action with its button disabled, so a double-click can't fire twice.
async function withBusy(button, fn, statusEl = $("#serving-status")) {
  if (button) { button.disabled = true; button.setAttribute("aria-busy", "true"); }
  statusEl.textContent = "";
  statusEl.className = "form-status";
  try {
    await fn();
  } catch (err) {
    statusEl.textContent = err.message;
    statusEl.className = "form-status err";
  } finally {
    if (button) { button.removeAttribute("aria-busy"); button.disabled = false; }
    render(); // restores correct disabled states
  }
}

function flashServing() {
  const box = $("#serving");
  box.classList.remove("flash");
  void box.offsetWidth;
  box.classList.add("flash");
}

// ---------- events ----------

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const btn = $("#register-btn");
  const statusEl = $("#form-status");
  setFieldError("patientName", "");
  setFieldError("mobile", "");
  await withBusy(btn, async () => {
    try {
      const appt = await api.register(nameInput.value, mobileInput.value);
      statusEl.innerHTML = `Registered <strong>${escapeHtml(appt.appointmentNo)}</strong> for ${escapeHtml(appt.patientName)}`;
      statusEl.className = "form-status ok";
      form.reset();
      nameInput.focus();
      state.freshId = appt.id;
      await refresh();
    } catch (err) {
      if (err.fields) {
        for (const [field, msg] of Object.entries(err.fields)) setFieldError(field, msg);
        (err.fields.patientName ? nameInput : mobileInput).focus();
        return;
      }
      throw err;
    }
  }, statusEl);
});

function setFieldError(field, message) {
  const input = $(`#${field}`);
  $(`#${field}-error`).textContent = message;
  if (message) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
}

// Keep the mobile field to digits only, and clear errors as the user fixes them.
mobileInput.addEventListener("input", () => {
  mobileInput.value = mobileInput.value.replace(/\D/g, "").slice(0, 10);
  setFieldError("mobile", "");
});
nameInput.addEventListener("input", () => setFieldError("patientName", ""));

$("#next-btn").addEventListener("click", (e) => withBusy(e.currentTarget, async () => {
  const appt = await api.next();
  state.freshId = appt.id;
  await refresh();
}));
$("#again-btn").addEventListener("click", (e) => withBusy(e.currentTarget, async () => {
  await api.call(state.current.id);
  state.freshId = state.current.id;
  await refresh();
}));
$("#complete-btn").addEventListener("click", (e) => withBusy(e.currentTarget, async () => {
  state.freshId = state.current.id;
  await api.setStatus(state.current.id, "completed");
  await refresh();
}));

$("#rows").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;
  withBusy(btn, async () => {
    state.freshId = id;
    if (btn.dataset.action === "call") await api.call(id);
    else await api.setStatus(id, "completed");
    await refresh();
  });
});

$("#rows").addEventListener("change", (e) => {
  const select = e.target.closest("select[data-action='status']");
  if (!select) return;
  withBusy(select, async () => {
    state.freshId = select.dataset.id;
    await api.setStatus(select.dataset.id, select.value);
    await refresh();
  });
});

$("#chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  state.filter = chip.dataset.filter;
  document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  renderRows();
});

// ---------- live updates ----------

const conn = $("#conn");
const CONN_TEXT = { live: "Live", offline: "Reconnecting…", polling: "Live (polling)" };

connectLive({
  onState: (s) => { conn.dataset.state = s; conn.textContent = CONN_TEXT[s]; },
  onMessage: (msg) => {
    if (msg.type === "snapshot") return;
    if (msg.type === "called" && String(msg.appointment?.id) !== String(state.current?.id)) flashServing();
    if (msg.appointment) state.freshId = msg.appointment.id;
    refresh(); // re-render on every event so two doctor tabs stay in sync
  },
  onReconnect: refresh,
  onPoll: refresh
});

// ---------- start ----------
hydrateIcons();
$("#today").textContent = longDate();
refresh().catch((err) => {
  $("#serving-status").textContent = `Could not load appointments: ${err.message}`;
  $("#serving-status").className = "form-status err";
});
