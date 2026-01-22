// Typing Effect
const text = ["Frontend Developer 💻", "UI Designer 🎨", "🚀"];
let i = 0, j = 0;
const typing = document.querySelector(".typing");

function type() {
  if (j < text[i].length) {
    typing.innerHTML += text[i][j++];
    setTimeout(type, 100);
  } else setTimeout(erase, 1200);
}

function erase() {
  if (j > 0) {
    typing.innerHTML = text[i].substring(0, --j);
    setTimeout(erase, 60);
  } else {
    i = (i + 1) % text.length;
    setTimeout(type, 400);
  }
}
type();

// Reveal Scroll
const reveal = document.querySelectorAll(".reveal");
const topBtn = document.getElementById("top");

window.addEventListener("scroll", () => {
  reveal.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100)
      el.classList.add("active");
  });

  topBtn.style.display = window.scrollY > 400 ? "flex" : "none";
});

topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Skills Animation
document.querySelectorAll(".skill-circle").forEach(circle => {
  const percent = circle.dataset.percent;
  let current = 0;
  const span = circle.querySelector(".skill-percent");

  const interval = setInterval(() => {
    if (current >= percent) clearInterval(interval);
    else {
      current++;
      span.innerText = current + "%";
    }
  }, 15);

  circle.style.background =
    `conic-gradient(#ff6b81 0deg ${(percent/100)*360}deg, rgba(0,0,0,0.1) ${(percent/100)*360}deg 360deg)`;
});

// Resume Preview
function openResume() {
  document.getElementById("resumeModal").style.display = "block";
}
function closeResume() {
  document.getElementById("resumeModal").style.display = "none";
}

// EmailJS Setup (REPLACE IDs)
emailjs.init("YOUR_PUBLIC_KEY");

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      alert("Message sent successfully! 📩");
      this.reset();
    })
    .catch(() => {
      alert("Error sending message ❌");
    });
});

// AOS
AOS.init({ duration: 1000 });

// Particles
particlesJS("particles-js", {
  particles: {
    number: { value: 120 },
    color: { value: "#ff6b81" },
    size: { value: 2 },
    line_linked: { enable: true, color: "#ff6b81", opacity: 0.3 },
    move: { speed: 1.5 }
  }
});
