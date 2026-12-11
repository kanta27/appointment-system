// Waiting-room display: shows the called appointment, updates live, chimes and announces.
import { api } from "../shared/api.js";
import { connectLive } from "../shared/socket.js";
import { spokenNumber, longDate } from "../shared/format.js";
import { hydrateIcons, icon } from "../shared/icons.js";

const $ = (sel) => document.querySelector(sel);
const stage = document.querySelector(".stage");
let current = null;
let today = [];
let audioCtx = null;
let pollPrimed = false;
let muted = localStorage.getItem("display-muted") === "1";

// ---------- render ----------

function render() {
  const lastDone = today
    .filter((r) => r.status === "completed" && r.calledAt)
    .sort((a, b) => b.calledAt.localeCompare(a.calledAt))[0];

  if (current) {
    setStage("called", "Now calling", current.appointmentNo, current.patientName, "Please proceed to the doctor");
  } else if (lastDone) {
    setStage("done", "Last called", lastDone.appointmentNo, lastDone.patientName, "Consultation completed");
  } else {
    setStage("idle", "Now calling", "—", "", "Please wait for your number to be called");
  }

  const next = today.filter((r) => r.status === "waiting").slice(0, 3);
  $("#upnext").innerHTML = next.length
    ? next.map((r) => `<li>${r.appointmentNo.replace(/[^A-Z0-9-]/g, "")}</li>`).join("")
    : `<li class="none">No one waiting</li>`;
}

function setStage(state, label, token, name, status) {
  stage.dataset.state = state;
  $("#label").textContent = label;
  $("#token").textContent = token;
  $("#patient").textContent = name;
  const line = $("#status-line");
  line.textContent = status;
  line.dataset.tone = state;
}

function animateCall() {
  const token = $("#token");
  const patient = $("#patient");
  for (const el of [token, patient, stage]) el.classList.remove("flip", "flip-late", "ring");
  void token.offsetWidth; // restart the animation
  token.classList.add("flip");
  patient.classList.add("flip-late");
  stage.classList.add("ring");
}

// ---------- sound ----------

// Two-tone "ding-dong" from the Web Audio API: no audio file needed.
function chime() {
  if (!audioCtx || muted) return;
  const now = audioCtx.currentTime;
  [[880, 0], [659.25, 0.28]].forEach(([freq, offset]) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.35, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.6);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.65);
  });
}

// Spoken announcement after the chime, with an Indian English voice when available.
function announce(appt) {
  if (muted || !("speechSynthesis" in window)) return;
  const text = `Appointment ${spokenNumber(appt.appointmentNo)}, ${appt.patientName}, please proceed to the doctor`;
  const utter = new SpeechSynthesisUtterance(text);
  const voice = speechSynthesis.getVoices().find((v) => v.lang === "en-IN") ?? speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
  if (voice) utter.voice = voice;
  utter.lang = voice?.lang ?? "en-IN";
  utter.rate = 0.9;
  speechSynthesis.cancel();
  setTimeout(() => speechSynthesis.speak(utter), 900);
}

function renderMute() {
  const btn = $("#mute");
  btn.setAttribute("aria-pressed", String(muted));
  btn.innerHTML = muted ? `${icon("volumeOff")} Sound off` : `${icon("volume")} Sound on`;
}

$("#mute").addEventListener("click", () => {
  muted = !muted;
  localStorage.setItem("display-muted", muted ? "1" : "0");
  if (muted) speechSynthesis?.cancel();
  renderMute();
});

$("#gate-btn").addEventListener("click", async () => {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  await audioCtx.resume();
  $("#sound-gate").hidden = true;
  if ("speechSynthesis" in window) speechSynthesis.getVoices(); // warm up the voice list
});

// ---------- data ----------

async function refresh() {
  const [rows, cur] = await Promise.all([api.today(), api.current()]);
  today = rows;
  current = cur;
  render();
}

const conn = $("#conn");
const CONN_TEXT = { live: "Live", offline: "Reconnecting…", polling: "Live (polling)" };

connectLive({
  onState: (s) => { conn.dataset.state = s; conn.textContent = CONN_TEXT[s]; },
  onMessage: async (msg) => {
    if (msg.type === "snapshot") { current = msg.current; render(); return; }
    await refresh();
    if (msg.type === "called") {
      animateCall();
      chime();
      announce(msg.appointment);
    }
  },
  onReconnect: refresh,
  // Polling fallback: notice a new call by comparing ids/timestamps.
  onPoll: async () => {
    const primed = pollPrimed; pollPrimed = true;
    const before = current ? `${current.id}:${current.calledAt}` : null;
    await refresh();
    const after = current ? `${current.id}:${current.calledAt}` : null;
    if (primed && after && after !== before) { animateCall(); chime(); announce(current); }
  }
});

// ---------- clock + start ----------

function tick() {
  $("#clock").textContent = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}
tick();
setInterval(tick, 10_000);
$("#date").textContent = longDate();
hydrateIcons();
renderMute();
refresh();

// ?silent skips the sound prompt (a muted TV, or taking screenshots); calls still update visually.
if (new URLSearchParams(location.search).has("silent")) $("#sound-gate").hidden = true;
