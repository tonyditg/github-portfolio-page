const skills = [
  "I build responsive page layouts using HTML and CSS.",
  "I use JavaScript to add interactivity to websites.",
  "I organize and publish projects using GitHub and GitHub Pages.",
  "I focus on clean design, readability, and user experience."
];

const skillBtn = document.getElementById("skillBtn");
const skillOutput = document.getElementById("skillOutput");

if (skillBtn && skillOutput) {
  skillBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * skills.length);
    skillOutput.textContent = skills[randomIndex];
  });
}