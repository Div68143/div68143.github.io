const projects = [
  [
    "VAANI",
    "VAANI",
    "01 / Voice AI",
    "Report a leaking pipe or a broken streetlight in Visakhapatnam by voice. VAANI captures the location and creates a ticket you can track. Use fictional details for the demo.",
    ["Speech recognition", "Leaflet", "JavaScript"],
    "#a792ff",
  ],
  [
    "TourMate",
    "TourMate",
    "02 / Group travel",
    "Swipe through trips, post an itinerary or request a seat. Hosts can approve travellers before either side sees the other’s contact details. Try a sample trip without signing in.",
    ["JavaScript", "Workers", "D1"],
    "#6beac7",
  ],
  [
    "Gesture Control",
    "Gesture-Control",
    "03 / Computer vision",
    "Control a music player with two fingers. Point up or down to change volume, or swipe sideways to switch tracks. Start a built-in loop and enable your camera.",
    ["MediaPipe", "Web Audio", "Canvas"],
    "#dcff7e",
  ],
  [
    "AI Autocorrect",
    "AI-Autocorrect",
    "04 / Language tools",
    "Paste a paragraph or load the example. Quill ranks spelling suggestions using word frequency and edit distance. Accept changes individually or teach it a new word.",
    ["Python", "JavaScript", "NLP"],
    "#ffad65",
  ],
  [
    "Campus Voice Assistant",
    "Campus-Voice-Assistant",
    "05 / Conversational UI",
    "Ask Echo about exams, attendance or placements. It answers by voice or text across twelve campus topics using general guidance, without accessing student records.",
    ["Web Speech API", "JavaScript"],
    "#73c9ff",
  ],
];
let index = 0;
const dialog = $("dialog"),
  tabs = $(".tabs");
function illustration(i, color) {
  const repeat = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
  const ring = (x, y, r) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" />';
  let shape;
  if (i === 0)
    shape =
      repeat(
        9,
        (k) =>
          '<ellipse cx="260" cy="210" rx="' +
          (150 + 5 * k) +
          '" ry="' +
          (140 + 5 * k) +
          '" opacity="' +
          (0.3 - k * 0.03) +
          '" />',
      ) +
      repeat(53, (k) => {
        let h =
          6 +
          Math.pow(Math.sin(k * 0.22 + 0.52), 2) *
            Math.sin((k * PI) / 52) *
            175;
        return (
          '<rect x="' +
          (81 + k * 6.8) +
          '" y="' +
          (210 - h / 2) +
          '" width="4" rx="2" height="' +
          h +
          '" fill="currentColor" stroke="none"/>'
        );
      });
  if (i === 1)
    shape =
      repeat(
        12,
        (k) =>
          '<path opacity=".35" d="M0 ' +
          (310 + k * 10) +
          "L145 " +
          (116 + k * 12) +
          "L220 " +
          (223 + k * 10) +
          "L339 " +
          (70 + k * 13) +
          "L520 " +
          (310 + k * 10) +
          '"/>',
      ) +
      '<path stroke-width="4" stroke-dasharray="6 7" d="M75 299C85 62 340 380 389 115"/>' +
      ring(75, 299, 12) +
      ring(389, 115, 18) +
      ring(389, 115, 7);
  if (i === 2) {
    let paths = [
      [
        [243, 353],
        [193, 310],
        [151, 263],
        [122, 203],
        [159, 217],
      ],
      [
        [243, 353],
        [210, 202],
        [193, 144],
        [178, 95],
        [167, 52],
      ],
      [
        [210, 202],
        [264, 191],
        [280, 123],
        [296, 73],
        [312, 36],
      ],
      [
        [264, 191],
        [310, 209],
        [321, 160],
        [292, 205],
        [283, 242],
      ],
      [
        [310, 209],
        [347, 236],
        [361, 192],
        [339, 228],
        [327, 258],
      ],
      [
        [347, 236],
        [243, 353],
        [264, 191],
      ],
    ];
    shape = paths
      .map(
        (a) =>
          '<polyline points="' +
          a.join(" ") +
          '" stroke-width="2"/>' +
          a.map(([x, y]) => ring(x, y, 6)).join(""),
      )
      .join("");
  }
  if (i === 3)
    shape =
      '<text x="260" y="180" font-size="62" fill="#f1e2ce" stroke="none" text-anchor="middle">recieve</text><path d="M140 159h240" stroke-width="4"/><text x="260" y="263" fill="currentColor" stroke="none" font-size="72" text-anchor="middle">receive</text><path d="M139 284h242" stroke-width="3"/>';
  if (i === 4)
    shape =
      repeat(
        35,
        (k) =>
          '<ellipse cx="260" cy="210" rx="158" ry="85" transform="rotate(' +
          k * 5 +
          ' 260 210)" opacity=".75"/>',
      ) +
      '<rect x="239" y="157" width="42" height="80" rx="21" fill="currentColor"/><path stroke-width="6" d="M222 210a38 38 0 0 0 76 0M260 248v22m-22 0h44"/>';
  return (
    '<svg viewBox="0 0 520 420" style="color:' +
    color +
    '"><g stroke="currentColor" fill="none">' +
    shape +
    "</g></svg>"
  );
}
function select(i) {
  index = (i + projects.length) % projects.length;
  const [name, repo, label, description, tech, color] = projects[index],
    url = "https://div68143.github.io/" + repo + "/";
  [...tabs.children].forEach((b, k) =>
    b.setAttribute("aria-pressed", k === index),
  );
  const active=tabs.children[index];
  if(active.offsetLeft-tabs.children[0].offsetLeft < tabs.scrollLeft ||
     active.offsetLeft-tabs.children[0].offsetLeft+active.offsetWidth > tabs.scrollLeft+tabs.clientWidth+1){
    tabs.scrollTo({left:active.offsetLeft-tabs.children[0].offsetLeft,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  $(".art").style.setProperty("--glow", color + "33");
  $(".art").innerHTML = illustration(index, color);
  $(".detail").innerHTML =
    "<small>" +
    label +
    "</small><h3>" +
    name +
    "</h3><p>" +
    description +
    '</p><div class="tags">' +
    tech.map((t) => "<span>" + t + "</span>").join("") +
    '</div><div class="row"><button class="btn primary" id="try">▷ &nbsp;Try demo</button><a target="_blank" rel="noopener" href="' +
    url +
    '">Live site ↗</a><a target="_blank" rel="noopener" href="https://github.com/Div68143/' +
    repo +
    '">GitHub ↗</a></div>';
  $("#num").textContent = "0" + (index + 1) + " / 05";
  $("#try").onclick = () => {
    $("#external").href = url;
    $("#demoTitle").textContent = name;
    let f = document.createElement("iframe");
    f.title = name + " demo";
    f.allow = ["microphone", "none", "camera", "clipboard-write", "microphone"][
      index
    ];
    if (index === 1) f.removeAttribute("allow");
    f.src = url;
    $("#screen").replaceChildren(f);
    dialog.showModal();
  };
}
projects.forEach(([name], i) => {
  let b = document.createElement("button");
  if(typeof previews==="undefined") b.textContent=name;
  else b.innerHTML = '<img alt="" src="'+previews[i]+'"><b>0'+(i+1)+'</b>'+name;
  b.onclick = () => select(i);
  tabs.append(b);
});
select(0);
$("#prev").onclick = () => select(index - 1);
$("#next").onclick = () => select(index + 1);
$("#close").onclick = () => dialog.close();
dialog.onclose = () => $("#screen").replaceChildren();
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => {
  $("nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
};
