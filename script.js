// Personalize the letter here. The HTML has matching fallback text for readers without JavaScript.
const keepsake = {
  recipient: "Swayangsidha Satapathy",
  sender: "Bala Sai Durga Raviteja Nallaganchu",
  reminders: [
    "You can take a break and still care deeply about your dreams.",
    "If a chapter feels too big today, start with one question.",
    "You don’t have to choose a career before you’ve had a chance to explore.",
    "It’s okay to ask someone to explain it a different way.",
    "Give yourself the same kindness you’d offer a friend after a hard exam.",
    "A subject you enjoy is worth exploring, even if you’re unsure where it leads.",
    "Some days, getting a good night’s sleep is the kindest plan for tomorrow.",
    "Learning something new about yourself is a good reason to change your mind."
  ]
};

for (const name of document.querySelectorAll("[data-recipient]")) {
  name.textContent = keepsake.recipient;
}
document.querySelector("#sender").textContent = keepsake.sender;
document.title = `A little reminder for ${keepsake.recipient}`;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const button = document.querySelector("#remind");
const message = document.querySelector("#message");
let next = 0;

button.addEventListener("click", () => {
  message.textContent = keepsake.reminders[next];
  next = (next + 1) % keepsake.reminders.length;
  // If the button was at the bottom of the screen, bring just the new text into view.
  if (message.getBoundingClientRect().bottom > window.innerHeight) {
    message.scrollIntoView({ block: "nearest" });
  }
  if (!reduceMotion.matches && message.animate) {
    message.getAnimations().forEach(animation => animation.cancel());
    message.animate(
      [{ opacity: 0.25, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 360, easing: "ease-out" }
    );
  }
});
if (keepsake.reminders.length) {
  message.textContent = "";
  button.hidden = false;
}

// Animate only on arrival. There is no hidden state that depends on a script to clear it.
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });
  document.querySelectorAll("[data-reveal]").forEach(item => observer.observe(item));
}
