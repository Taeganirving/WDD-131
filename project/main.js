"use strict";

const nightmares = [
  {
    id: "the-last-room",
    title: "The Last Room",
    setting: "a hotel",
    tagline: "A room at the end of a hallway that should not be there.",
    photo: {
      src: "images/watcher-hallway.jpg",
      width: 1200,
      height: 627,
      alt: "Silhouetted man walking through a dark hallway toward a light"
    }
  },
  {
    id: "the-ward",
    title: "The Ward",
    setting: "a hospital",
    tagline: "White corridors that go on too long. The lights hum.",
    photo: {
      src: "images/ward-corridor.jpg",
      width: 2048,
      height: 1536,
      alt: "Empty hospital corridor lit by overhead fixtures"
    }
  },
  {
    id: "the-street-that-never-ends",
    title: "The Street That Never Ends",
    setting: "a suburb",
    tagline: "A foggy road at night, and the same houses again and again.",
    photo: {
      src: "images/street-fog.webp",
      width: 600,
      height: 900,
      alt: "Road disappearing into fog at night"
    }
  },
  {
    id: "the-empty-house",
    title: "The Empty House",
    setting: "a nursery",
    tagline: "A home that feels lived in, and entirely empty.",
    photo: null
  },
  {
    id: "after-hours",
    title: "After Hours",
    setting: "an office",
    tagline: "The workday is over. The building is not empty.",
    photo: null
  },
  {
    id: "a-perfect-morning",
    title: "A Perfect Morning",
    setting: "home",
    tagline: "An ordinary morning. Everything is exactly right, and that is what is wrong.",
    photo: null
  }
];

const lastNightmareKey = "wake-up:last-nightmare";
const signupKey = "wake-up:signup";

function readSaved(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function renderCard({ id, title, setting, tagline, photo }, number) {
  const visual = photo
    ? `<img src="${photo.src}" width="${photo.width}" height="${photo.height}" alt="${photo.alt}" loading="lazy">`
    : `<div class="card-number" aria-hidden="true">${String(number).padStart(2, "0")}</div>`;

  return `
    <article class="nightmare-card" id="${id}" tabindex="-1">
      ${visual}
      <div class="card-copy">
        <h2><a href="#${id}" data-nightmare="${id}">${title}</a></h2>
        <p class="card-setting">Setting: ${setting}.</p>
        <p>${tagline}</p>
      </div>
    </article>`;
}

function setupExplorer() {
  const cards = document.querySelector("#nightmare-cards");

  if (!cards) {
    return;
  }

  const search = document.querySelector("#nightmare-search");
  const filters = document.querySelector("#setting-filters");
  const status = document.querySelector("#search-status");
  const settings = ["All", ...new Set(nightmares.map(({ setting }) => setting))];
  let activeSetting = "All";

  filters.innerHTML = settings.map((setting) => {
    const label = setting.replace(/^(a|an) /, "");
    return `<button type="button" data-setting="${setting}" aria-pressed="${setting === activeSetting}">${label[0].toUpperCase()}${label.slice(1)}</button>`;
  }).join("");

  function updateCards() {
    const query = search.value.trim().toLowerCase();
    const matches = nightmares.filter(({ title, setting, tagline }) => {
      const searchableText = `${title} ${setting} ${tagline}`.toLowerCase();
      return (activeSetting === "All" || setting === activeSetting) && searchableText.includes(query);
    });

    cards.innerHTML = matches.map((nightmare) => renderCard(nightmare, nightmares.indexOf(nightmare) + 1)).join("");
    status.textContent = matches.length ? "" : "No nightmares match that search.";
  }

  function rememberNightmare(id) {
    const nightmare = nightmares.find((entry) => entry.id === id);

    if (nightmare) {
      save(lastNightmareKey, nightmare.title);
    }
  }

  search.addEventListener("input", updateCards);
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-setting]");

    if (button) {
      activeSetting = button.dataset.setting;
      filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
      updateCards();
    }
  });
  cards.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-nightmare]");

    if (link) {
      rememberNightmare(link.dataset.nightmare);
    }
  });

  updateCards();
  const initialNightmare = document.getElementById(window.location.hash.slice(1));

  if (initialNightmare?.classList.contains("nightmare-card")) {
    rememberNightmare(initialNightmare.id);
    initialNightmare.scrollIntoView();
  }
}

function setupUpdates() {
  const form = document.querySelector("#updates-form");

  if (!form) {
    return;
  }

  const status = document.querySelector("#signup-status");
  const select = document.querySelector("#signup-nightmare");
  const savedSignup = readSaved(signupKey);

  function showConfirmation(name) {
    status.textContent = `You're on the list. ${name}`;
    form.hidden = true;
  }

  if (typeof savedSignup?.name === "string" && savedSignup.name.trim()) {
    showConfirmation(savedSignup.name);
    return;
  }

  select.insertAdjacentHTML("beforeend", nightmares.map(({ id, title }) =>
    `<option value="${id}">${title}</option>`
  ).join(""));

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const data = new FormData(form);
    const signup = {
      name: data.get("name").trim(),
      email: data.get("email").trim(),
      nightmare: data.get("nightmare"),
      playtest: data.has("playtest")
    };

    if (save(signupKey, signup)) {
      showConfirmation(signup.name);
    } else {
      status.textContent = "This browser could not save your signup.";
    }
  });
}

function showLastNightmare() {
  const note = document.querySelector("#last-nightmare");
  const title = readSaved(lastNightmareKey);

  if (note && nightmares.some((nightmare) => nightmare.title === title)) {
    note.textContent = `Last nightmare you looked at: ${title}`;
    note.hidden = false;
  }
}

setupExplorer();
setupUpdates();
showLastNightmare();
window.addEventListener("pageshow", showLastNightmare);
