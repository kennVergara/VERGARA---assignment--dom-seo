const facts = [
  "Guitar playing helps improve finger dexterity and musical creativity.",
  "Making Music brings me closer to my bandmates",
  "These so-called hobbies pretty much sums up what I do in life.",
];

let factIndex = 0;

document.getElementById("change-text-btn").addEventListener("click", () => {
  const p = document.getElementById("hobby-text");
  p.style.opacity = "0";
  setTimeout(() => {
    p.textContent = facts[factIndex];
    factIndex = (factIndex + 1) % facts.length;
    p.style.opacity = "1";
  }, 300);
});

document.getElementById("add-item-btn").addEventListener("click", () => {
  const ul = document.getElementById("hobby-list");
  const relatedHobbies = [
    "Learning Music Theory",
    "Exercising my fingers for guitar playing",
    "Collaborating with friends to make music",
  
  ];
  let newHobby;
  do {
    newHobby = relatedHobbies[Math.floor(Math.random() * relatedHobbies.length)];
  } while (
    Array.from(ul.children).some((li) => li.textContent === newHobby)
  );
  const li = document.createElement("li");
  li.textContent = newHobby;
  ul.appendChild(li);
});

document.getElementById("remove-item-btn").addEventListener("click", () => {
  const ul = document.getElementById("hobby-list");
  if (ul.children.length > 1) {
    ul.removeChild(ul.lastElementChild);
  } else {
    alert("Can't remove the last hobby!");
  }
});