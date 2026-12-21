// Interactive Timeline of History
// Built with vanilla JavaScript — no frameworks required.

const events = [
  {
    year: -3100, displayYear: "c. 3100 BCE", title: "Early Dynastic Egypt",
    period: "ancient",
    description: "The early dynastic period of ancient Egypt began as Upper and Lower Egypt were unified under early kings. The civilization that developed along the Nile became known for its monumental architecture, writing, art and long-lasting institutions."
  },
  {
    year: -2560, displayYear: "c. 2560 BCE", title: "Great Pyramid of Giza",
    period: "ancient",
    description: "The Great Pyramid was built as the tomb of Pharaoh Khufu at Giza. It is the largest of the Giza pyramids and the only surviving structure of the traditional Seven Wonders of the Ancient World."
  },
  {
    year: -776, displayYear: "776 BCE", title: "First Recorded Olympic Games",
    period: "ancient",
    description: "The earliest recorded Olympic Games took place at Olympia in ancient Greece. The athletic festival was held in honor of Zeus and became an important part of Greek religious and cultural life."
  },
  {
    year: -563, displayYear: "c. 5th century BCE", title: "Life of Gautama Buddha",
    period: "ancient",
    description: "Siddhartha Gautama, known as the Buddha, taught a path focused on understanding suffering and the way to its cessation. Buddhism grew into a major religious and philosophical tradition across Asia. Traditional dates for his life vary."
  },
  {
    year: -500, displayYear: "c. 5th century BCE", title: "Classical Greek Philosophy",
    period: "ancient",
    description: "Thinkers in ancient Greece developed influential approaches to philosophy, mathematics, politics and natural inquiry. Their ideas shaped later scholarship in Europe, the Middle East and beyond."
  },
  {
    year: 476, displayYear: "476 CE", title: "End of the Western Roman Empire",
    period: "medieval",
    description: "The deposition of Romulus Augustulus is traditionally used as the date for the end of the Western Roman Empire. Roman political, legal and cultural institutions continued to influence Europe and the Mediterranean world."
  },
  {
    year: 622, displayYear: "622 CE", title: "The Hijra",
    period: "medieval",
    description: "The migration of Prophet Muhammad and his followers from Mecca to Medina became a turning point in Islamic history. The event marks the beginning of the Islamic calendar."
  },
  {
    year: 800, displayYear: "800 CE", title: "Charlemagne Crowned Emperor",
    period: "medieval",
    description: "Pope Leo III crowned Charlemagne emperor in Rome. The event strengthened the connection between Frankish rulers and the papacy and became important in the history of medieval Europe."
  },
  {
    year: 1206, displayYear: "1206 CE", title: "Delhi Sultanate Begins",
    period: "medieval",
    description: "Qutb al-Din Aibak established the Mamluk dynasty after the Ghurid period, marking the beginning of the Delhi Sultanate. Successive dynasties ruled large parts of the Indian subcontinent."
  },
  {
    year: 1450, displayYear: "c. 1450 CE", title: "Printing Revolution in Europe",
    period: "medieval",
    description: "Johannes Gutenberg's movable-type printing technology helped make the production of books faster and more affordable in Europe. Printing transformed the spread of knowledge, literacy and debate."
  },
  {
    year: 1492, displayYear: "1492 CE", title: "Columbus Reaches the Caribbean",
    period: "medieval",
    description: "Christopher Columbus's Spanish-sponsored expedition reached islands in the Caribbean. This initiated sustained contact between Europe and the Americas, followed by conquest, colonization, exchange and immense harm to Indigenous communities."
  },
  {
    year: 1757, displayYear: "1757 CE", title: "Battle of Plassey",
    period: "modern",
    description: "The East India Company's victory at the Battle of Plassey greatly expanded its political influence in Bengal. The event was a major turning point in the growth of British colonial power in India."
  },
  {
    year: 1776, displayYear: "1776 CE", title: "American Declaration of Independence",
    period: "modern",
    description: "On 4 July 1776, representatives of thirteen British colonies adopted the Declaration of Independence. It announced their separation from Britain and articulated influential political ideals."
  },
  {
    year: 1789, displayYear: "1789 CE", title: "French Revolution Begins",
    period: "modern",
    description: "The French Revolution challenged the monarchy and the old social order. It reshaped France and had a lasting influence on ideas about citizenship, rights, sovereignty and political authority."
  },
  {
    year: 1857, displayYear: "1857 CE", title: "Indian Rebellion of 1857",
    period: "modern",
    description: "A major uprising against East India Company rule began among soldiers and spread to several regions. It had many causes and participants, and led to the end of Company rule and direct British Crown administration."
  },
  {
    year: 1914, displayYear: "1914 CE", title: "First World War Begins",
    period: "modern",
    description: "A crisis following the assassination of Archduke Franz Ferdinand escalated into a global conflict involving major powers. The war transformed borders, societies and international relations."
  },
  {
    year: 1945, displayYear: "1945 CE", title: "Second World War Ends",
    period: "modern",
    description: "The Second World War ended in 1945 after years of global conflict and immense human suffering. Its aftermath included the founding of the United Nations and major changes to the international order."
  },
  {
    year: 1947, displayYear: "15 August 1947", title: "India Becomes Independent",
    period: "modern",
    description: "India became independent from British rule on 15 August 1947. Independence followed a long and diverse freedom movement and coincided with Partition, which caused mass displacement and violence."
  },
  {
    year: 1969, displayYear: "1969 CE", title: "Apollo 11 Moon Landing",
    period: "contemporary",
    description: "NASA's Apollo 11 mission landed astronauts Neil Armstrong and Buzz Aldrin on the Moon while Michael Collins orbited above. Armstrong and Aldrin walked on the lunar surface in July 1969."
  },
  {
    year: 1989, displayYear: "1989 CE", title: "Berlin Wall Opens",
    period: "contemporary",
    description: "In November 1989, restrictions at the Berlin Wall were opened amid peaceful demonstrations and political change in East Germany. The event became a powerful symbol of the end of the Cold War division in Europe."
  },
  {
    year: 2001, displayYear: "2001 CE", title: "Wikipedia Launches",
    period: "contemporary",
    description: "Wikipedia launched as a free online encyclopedia that people could collaboratively edit. It became one of the world's most widely used reference resources."
  },
  {
    year: 2022, displayYear: "2022 CE", title: "First Images from the James Webb Space Telescope",
    period: "contemporary",
    description: "NASA and its partners released the first full-color scientific images from the James Webb Space Telescope in July 2022. The observatory studies the universe in infrared light."
  }
];

const container = document.getElementById("timelineContainer");
const searchInput = document.getElementById("searchInput");
const periodFilter = document.getElementById("periodFilter");
const resultsCount = document.getElementById("resultsCount");
const modal = document.getElementById("eventModal");
const closeModalButton = document.getElementById("closeModal");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const periodNames = {
  ancient: "Ancient history",
  medieval: "Medieval history",
  modern: "Modern history",
  contemporary: "Contemporary history"
};

events.sort((a, b) => a.year - b.year);

function createEventCard(event, index) {
  const item = document.createElement("div");
  item.className = `timeline-item ${index % 2 === 0 ? "left" : "right"}`;

  const card = document.createElement("button");
  card.type = "button";
  card.className = "event-card";
  card.setAttribute("aria-label", `Read more about ${event.title}, ${event.displayYear}`);

  const year = document.createElement("span");
  year.className = "event-year";
  year.textContent = event.displayYear;

  const title = document.createElement("h3");
  title.textContent = event.title;

  const description = document.createElement("p");
  description.textContent = event.description.length > 112
    ? `${event.description.slice(0, 112).trim()}…`
    : event.description;

  const tag = document.createElement("span");
  tag.className = "period-tag";
  tag.textContent = periodNames[event.period];

  card.append(year, title, description, tag);
  card.addEventListener("click", () => openEventDetails(event));
  item.appendChild(card);
  return item;
}

function displayEvents(list) {
  container.replaceChildren();

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No events found. Try another keyword or choose a different period.";
    container.appendChild(empty);
  } else {
    list.forEach((event, index) => {
      container.appendChild(createEventCard(event, index));
    });
  }

  resultsCount.textContent = `Showing ${list.length} of ${events.length} events`;
}

function filterEvents() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedPeriod = periodFilter.value;

  const filtered = events.filter(event => {
    const searchableText = [
      event.title,
      event.displayYear,
      event.description,
      periodNames[event.period]
    ].join(" ").toLocaleLowerCase();

    const matchesSearch = searchableText.includes(query);
    const matchesPeriod = selectedPeriod === "all" || event.period === selectedPeriod;
    return matchesSearch && matchesPeriod;
  });

  displayEvents(filtered);
}

function openEventDetails(event) {
  document.getElementById("modalPeriod").textContent = periodNames[event.period];
  document.getElementById("modalYear").textContent = event.displayYear;
  document.getElementById("modalTitle").textContent = event.title;
  document.getElementById("modalDescription").textContent = event.description;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeModalButton.focus();
}

function closeEventDetails() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

searchInput.addEventListener("input", filterEvents);
periodFilter.addEventListener("change", filterEvents);
closeModalButton.addEventListener("click", closeEventDetails);

modal.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close-modal")) closeEventDetails();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeEventDetails();
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("eventTotal").textContent = events.length;
document.getElementById("yearNow").textContent = new Date().getFullYear();
displayEvents(events);
