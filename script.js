// Little Learners Daycare — sample practice website
const programs = [
  { icon: "🧸", name: "Toddler Playgroup", age: "toddler", ages: "1–2 years", desc: "Gentle routines, sensory play and first words in a cosy, safe room.", price: "PKR 18,000 / month (sample)" },
  { icon: "🎨", name: "Preschool Discovery", age: "preschool", ages: "3–4 years", desc: "Art, stories, counting games and social skills through guided play.", price: "PKR 22,000 / month (sample)" },
  { icon: "✏️", name: "Kindergarten Ready", age: "kindergarten", ages: "5–6 years", desc: "Early reading, writing and maths to prepare confidently for school.", price: "PKR 26,000 / month (sample)" },
  { icon: "🎵", name: "Music & Movement", age: "preschool", ages: "3–4 years", desc: "Songs, rhythm and movement activities woven into the weekly plan.", price: "Included (sample)" },
  { icon: "🌱", name: "Little Gardeners", age: "kindergarten", ages: "5–6 years", desc: "Planting, nature walks and simple science for curious minds.", price: "Included (sample)" },
  { icon: "🍼", name: "Baby Steps Care", age: "toddler", ages: "1–2 years", desc: "One-to-one settling-in support with daily parent updates.", price: "PKR 18,000 / month (sample)" }
];

const grid = document.getElementById("programGrid");
const emptyMsg = document.getElementById("emptyMsg");

function renderPrograms(age) {
  const list = programs.filter(p => age === "all" || p.age === age);
  grid.innerHTML = list.map(p => `
    <article class="program">
      <div class="icon">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p class="meta">${p.ages} · ${p.price}</p>
    </article>`).join("");
  emptyMsg.hidden = list.length > 0;
}
renderPrograms("all");

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderPrograms(btn.dataset.age);
  });
});

// Fee calculator (sample prices)
document.getElementById("feeForm").addEventListener("submit", e => {
  e.preventDefault();
  const base = Number(document.getElementById("feeProgram").value);
  const days = Number(document.getElementById("feeDays").value);
  let total = base * (days / 5);
  if (document.getElementById("feeMeals").checked) total += 4000;
  if (document.getElementById("feeSibling").checked) total *= 0.9;
  const result = document.getElementById("feeResult");
  result.className = "result ok";
  result.textContent = `Estimated sample fee: PKR ${Math.round(total).toLocaleString()} / month`;
});

// Tour booking validation
document.getElementById("tourForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("tourName").value.trim();
  const phone = document.getElementById("tourPhone").value.trim();
  const age = Number(document.getElementById("tourAge").value);
  const date = document.getElementById("tourDate").value;
  const result = document.getElementById("tourResult");
  const fail = msg => { result.className = "result error"; result.textContent = msg; };

  if (name.length < 3) return fail("Please enter the parent's full name.");
  if (!/^0?3\d{2}[- ]?\d{7}$/.test(phone.replace(/\s/g, ""))) return fail("Please enter a valid mobile number, e.g. 03XX-XXXXXXX.");
  if (!age || age < 1 || age > 6) return fail("Child's age must be between 1 and 6 years.");
  if (!date || new Date(date) < new Date(new Date().toDateString())) return fail("Please choose today or a future date for the tour.");

  result.className = "result ok";
  result.textContent = `Thank you, ${name}! Your sample tour request for ${date} has been noted. (Practice form — nothing was sent.)`;
});

// FAQ accordion
document.querySelectorAll(".faq-q").forEach(q => {
  q.addEventListener("click", () => q.parentElement.classList.toggle("open"));
});

// Mobile nav
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
