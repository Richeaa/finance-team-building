/* =========================================================
   ONE FINANCE DAYS OUT 2026 — script.js
   Data sourced from the event's rundown / hotel / hiace /
   team-game sheet. Committee: edit the arrays below as needed.
   ========================================================= */

/* ---------- 1. HOTEL ROOMS (Padma Hotel) ---------- */
const rooms = [
  { room: 1,  type: "Deluxe Room",        occupants: ["Sheilla PRATAMA"] },
  { room: 2,  type: "Deluxe Balcony Twin", occupants: ["Abdillah", "Ari KURNIAWAN"] },
  { room: 3,  type: "Deluxe Balcony Twin", occupants: ["Gindo INDOMO", "Jack DAVID"] },
  { room: 4,  type: "Deluxe Balcony Twin", occupants: ["Daniel RAHARJO PUTRO", "Sri Permana PANJI PATRIA"] },
  { room: 5,  type: "Deluxe Balcony Twin", occupants: ["Johan TRI SUMARNO", "Adeityo Priyadi PAMUNGKAS"] },
  { room: 6,  type: "Deluxe Balcony Twin", occupants: ["Kellvin ADHITYA", "Adriansyah"] },
  { room: 7,  type: "Deluxe Balcony Twin", occupants: ["Alexander Kelvin Sebastian SANDEHANG", "Rich Edrick ANTHONIOS"] },
  { room: 8,  type: "Deluxe Balcony Twin", occupants: ["Asykari HASBULLAH", "Suryo GURITNO"] },
  { room: 9,  type: "Deluxe Balcony Twin", occupants: ["Silvia FRILIANA", "Ervina KOSASIH"] },
  { room: 10, type: "Deluxe Balcony Twin", occupants: ["Helen HELEN", "Erywati MARGARETHA SIBURIAN"] },
  { room: 11, type: "Deluxe Balcony Twin", occupants: ["Destalianiko Andikarini", "Merdu Gandini"] },
  { room: 12, type: "Deluxe Balcony Twin", occupants: ["Ivana IVANA", "Teti Solihah"] },
  { room: 13, type: "Deluxe Balcony Twin", occupants: ["Ninit PRAPTINI", "Atika Saras Dewi"] },
  { room: 14, type: "Deluxe Balcony Twin", occupants: ["Caesilia OSE VIRGIYANTI", "Adetya Rianthie"] },
  { room: 15, type: "Deluxe Room",        occupants: ["Rizka", "Dinar"] },
  { room: 16, type: "Deluxe Balcony Twin", occupants: ["Shinta ANGELICA", "Nuraeni"] },
  { room: 17, type: "Deluxe Balcony Twin", occupants: ["Hardiana Febrianti", "Louise STEPHANIE"] },
  { room: 18, type: "Deluxe Balcony Twin", occupants: ["Hotmaria SIMANGUNSONG", "Muhammad AULIA ADNAN"] },
  { room: 19, type: "Deluxe Balcony Twin", occupants: ["Budi SETIAWAN", "Bachtiar KUSUMA ATMAJA"] },
];

/* ---------- 2. RIDES (Hiace & personal cars) ---------- */
const vehicles = [
  { label: "Hiace 1", note: "Departs 05:30 · Cibis – Cikarang – Noah's Park",
    occupants: [
      { name: "Daniel RAHARJO PUTRO" }, { name: "Ari KURNIAWAN" },
      { name: "Sri Permana PANJI PATRIA" }, { name: "Asykari HASBULLAH" },
      { name: "Suryo GURITNO", seat: "Front" }, { name: "Sheilla PRATAMA" },
      { name: "Erywati MARGARETHA SIBURIAN" }, { name: "Atika Saras Dewi", seat: "Leader" },
      { name: "Rizka" }, { name: "Dinar" }, { name: "Muhammad AULIA ADNAN" },
    ] },
  { label: "Hiace 2", note: "Departs 05:30 · Cibis – Cikarang – Noah's Park",
    occupants: [
      { name: "Gindo INDOMO" }, { name: "Jack DAVID" },
      { name: "Adeityo Priyadi PAMUNGKAS", seat: "Leader" }, { name: "Hotmaria SIMANGUNSONG" },
      { name: "Johan TRI SUMARNO" }, { name: "Destalianiko Andikarini" },
      { name: "Adetya Rianthie" }, { name: "Caesilia OSE VIRGIYANTI" },
      { name: "Louise STEPHANIE" }, { name: "Ninit PRAPTINI" },
    ] },
  { label: "Hiace 3", note: "Departs 05:30 · Cibis – Cikarang – Noah's Park",
    occupants: [
      { name: "Ervina KOSASIH" }, { name: "Helen HELEN" }, { name: "Merdu Gandini" },
      { name: "Ivana IVANA" }, { name: "Teti Solihah" }, { name: "Nuraeni" },
      { name: "Silvia FRILIANA", seat: "Leader" }, { name: "Hardiana Febrianti" },
      { name: "Rich Edrick ANTHONIOS" }, { name: "Alexander Kelvin Sebastian SANDEHANG" },
    ] },
  { label: "Personal Car", note: "Self-driven",
    occupants: [
      { name: "Kellvin ADHITYA" }, { name: "Adriansyah" },
      { name: "Bachtiar KUSUMA ATMAJA" }, { name: "Budi SETIAWAN", seat: "Front" },
      { name: "Shinta ANGELICA" }, { name: "Abdillah" },
    ] },
];

/* ---------- 3. GAME TEAMS ---------- */
const teams = [
  { no: 1, members: ["Suryo GURITNO", "Helen HELEN", "Adeityo Priyadi PAMUNGKAS", "Ninit PRAPTINI", "Rich Edrick ANTHONIOS", "Louise STEPHANIE"] },
  { no: 2, members: ["Caesilia OSE VIRGIYANTI", "Sri Permana PANJI PATRIA", "Erywati MARGARETHA SIBURIAN", "Atika Saras Dewi", "Adriansyah", "Daniel RAHARJO PUTRO"] },
  { no: 3, members: ["Shinta ANGELICA", "Gindo INDOMO", "Asykari HASBULLAH", "Rizka", "Silvia FRILIANA", "Muhammad AULIA ADNAN"] },
  { no: 4, members: ["Johan TRI SUMARNO", "Adetya Rianthie", "Bachtiar KUSUMA ATMAJA", "Nuraeni", "Ivana IVANA", "Kellvin ADHITYA"] },
  { no: 5, members: ["Alexander Kelvin Sebastian SANDEHANG", "Merdu Gandini", "Ervina KOSASIH", "Destalianiko Andikarini", "Budi SETIAWAN", "Sheilla PRATAMA"] },
  { no: 6, members: ["Jack DAVID", "Abdillah", "Hotmaria SIMANGUNSONG", "Teti Solihah", "Ari KURNIAWAN", "Hardiana Febrianti"] },
];

/* ---------- 4. POSTERS (committee: swap in the real image paths) ---------- */
const posters = [
    { src: "assets/flyer.png", caption: "Main Poster" },
  { src: "assets/Dresscode.png", caption: "Dresscode" },
  { src: "assets/game.png", caption: "Games" },
  { src: "assets/item.png", caption: "Activities" },
  { src: "assets/healthcare.png", caption: "Healthcare" },
  { src: "assets/poster-6.jpg", caption: "Coming Soon" },
];

/* ========================================================= */

function norm(s){ return (s || "").toLowerCase().trim(); }
function matches(name, q){ return norm(name).includes(q) || q.includes(norm(name).split(",")[0].trim()); }

/* ---------- SEARCH ---------- */
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const searchEmpty = document.getElementById("searchEmpty");
const resultStack = document.getElementById("resultStack");
const roomResult = document.getElementById("roomResult");
const hiaceResult = document.getElementById("hiaceResult");
const teamResult = document.getElementById("teamResult");

const EMPTY_DEFAULT_TEXT = "Type your name above and your room, ride, and team details will show up here.";
const EMPTY_NOTFOUND_TEXT = "Couldn't find that name. Double check the spelling, or ask the committee.";

function runSearch(){
  const q = norm(searchInput.value);
  searchClear.style.display = q ? "flex" : "none";

  if (q.length < 2){
    searchEmpty.textContent = EMPTY_DEFAULT_TEXT;
    searchEmpty.style.display = "block";
    resultStack.style.display = "none";
    return;
  }

  searchEmpty.style.display = "none";
  resultStack.style.display = "flex";

  // ROOM
  const room = rooms.find(r => r.occupants.some(o => matches(o, q)));
  if (room){
    roomResult.classList.add("show");
    document.getElementById("roomMain").textContent = `Room No. ${room.room}`;
    document.getElementById("roomDetail").innerHTML =
      `<b>${room.type}</b><br>Roommate(s): ${room.occupants.join(" & ")}`;
  } else {
    roomResult.classList.remove("show");
  }

  // VEHICLE
  let foundVehicle = null, foundOcc = null;
  for (const v of vehicles){
    const o = v.occupants.find(o => matches(o.name, q));
    if (o){ foundVehicle = v; foundOcc = o; break; }
  }
  if (foundVehicle){
    hiaceResult.classList.add("show");
    document.getElementById("hiaceMain").innerHTML =
      foundVehicle.label + (foundOcc.seat ? `<span class="tag-leader">${foundOcc.seat}</span>` : "");
    document.getElementById("hiaceDetail").innerHTML =
      `${foundVehicle.note}<br>Passengers: ${foundVehicle.occupants.map(o=>o.name).join(", ")}`;
  } else {
    hiaceResult.classList.remove("show");
  }

  // TEAM
  const team = teams.find(t => t.members.some(m => matches(m, q)));
  if (team){
    teamResult.classList.add("show");
    document.getElementById("teamMain").textContent = `Team ${team.no}`;
    document.getElementById("teamDetail").innerHTML =
      `Members: ${team.members.join(", ")}`;
  } else {
    teamResult.classList.remove("show");
  }

  if (!room && !foundVehicle && !team){
    searchEmpty.textContent = EMPTY_NOTFOUND_TEXT;
    searchEmpty.style.display = "block";
    resultStack.style.display = "none";
  }
}

searchInput.addEventListener("input", runSearch);
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  runSearch();
  searchInput.focus();
});

/* ---------- RUNDOWN DAY TOGGLE ---------- */
const dayButtons = document.querySelectorAll(".day-toggle button");
const trailDay1 = document.getElementById("trailDay1");
const trailDay2 = document.getElementById("trailDay2");
const dressNote = document.getElementById("dressNote");

dayButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    dayButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const day = btn.dataset.day;
    if (day === "1"){
      trailDay1.style.display = "block";
      trailDay2.style.display = "none";
      dressNote.innerHTML = '👕 Today\'s dresscode: <b>Polo Mills — Black</b>';
    } else {
      trailDay1.style.display = "none";
      trailDay2.style.display = "block";
      dressNote.innerHTML = '🏊 Today\'s dresscode: <b>Sport outfit (Yoga/Gym/Swimming)</b>';
    }
  });
});

/* ---------- SURPRISE GAME FLIP ---------- */
document.getElementById("surpriseCard").addEventListener("click", function(){
  this.classList.toggle("revealed");
});

/* ---------- DRESSCODE REFERENCE PHOTOS ---------- */
/* Same fallback pattern as the poster gallery: if the image file
   listed in assets/ doesn't exist yet, show the placeholder icon
   instead of a broken image. Committee: drop the real reference
   photos into assets/ using these exact filenames (or edit the
   src attributes in index.html to match your filenames):
     - assets/dresscode-polo.jpg    (Polo Mills — Black)
     - assets/dresscode-safari.jpg  (Safari Night)
     - assets/dresscode-sport.jpg   (Active & Comfy / sport outfit) */
document.querySelectorAll(".dress-photo").forEach(frame => {
  const img = frame.querySelector("img");
  if (!img) return;
  img.addEventListener("load", () => frame.classList.add("has-img"));
  img.addEventListener("error", () => frame.classList.remove("has-img"));
  if (img.complete && img.naturalWidth > 0) frame.classList.add("has-img");
});

/* ---------- ACTIVITY PHOTOS ---------- */
/* Same fallback pattern as dresscode/poster photos: shows a
   placeholder icon until the real photo file exists in assets/.
   Committee: drop these files into assets/ (or edit the src
   attributes in index.html to match your filenames):
     - assets/archery.jpg
     - assets/bumperball.jpg
     - assets/atv.jpg
     - assets/surprise-before.jpg  (shown before the card is tapped)
     - assets/surprise-after.jpg   (shown after the card is tapped) */
document.querySelectorAll(".activity-photo img").forEach(img => {
  img.addEventListener("load", () => img.classList.add("has-img"));
  img.addEventListener("error", () => img.classList.remove("has-img"));
  if (img.complete && img.naturalWidth > 0) img.classList.add("has-img");
});

/* ---------- POSTER GRID ---------- */
const posterGrid = document.getElementById("posterGrid");
posters.forEach((p, i) => {
  const tile = document.createElement("div");
  tile.className = "poster-tile neu-raised-sm";
  tile.dataset.index = i;
  tile.innerHTML = `
    <span class="poster-num">${i + 1}</span>
    <img src="${p.src}" alt="${p.caption}">
    <div class="poster-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>
      <span>${p.caption}</span>
    </div>
  `;
  const img = tile.querySelector("img");
  img.addEventListener("load", () => tile.classList.add("has-img"));
  img.addEventListener("error", () => tile.classList.remove("has-img"));
  tile.addEventListener("click", () => openLightbox(i));
  posterGrid.appendChild(tile);
});

/* ---------- LIGHTBOX ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxFrame = document.getElementById("lightboxFrame");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(i){
  const p = posters[i];
  lightboxImg.src = p.src;
  lightboxFrame.querySelector(".poster-placeholder span").textContent = p.caption;
  lightbox.classList.add("open");
}
lightboxImg.addEventListener("load", () => lightboxFrame.classList.add("has-img"));
lightboxImg.addEventListener("error", () => lightboxFrame.classList.remove("has-img"));
lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });

/* ---------- SMOOTH SCROLL (hero CTAs + bottom nav) ---------- */
document.querySelectorAll("[data-scroll]").forEach(el => {
  el.addEventListener("click", () => {
    document.querySelector(el.dataset.scroll).scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const navButtons = document.querySelectorAll(".nav-btn");
navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(btn.dataset.nav).scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ---------- SCROLL SPY (bottom nav active state) ---------- */
const sections = ["#home", "#lookup", "#rundown", "#activities", "#poster"]
  .map(id => document.querySelector(id))
  .filter(Boolean);

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = "#" + entry.target.id;
      navButtons.forEach(b => b.classList.toggle("active", b.dataset.nav === id));
    }
  });
}, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });

sections.forEach(s => spyObserver.observe(s));

/* ---------- REVEAL ON SCROLL ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));