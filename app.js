const screens = document.querySelectorAll(".screen");

const show = (id) => {
  screens.forEach((screen) => {
    screen.classList.toggle("hidden", screen.id !== id);
  });
};

const getUsers = () => {
  const raw = localStorage.getItem("users");
  try {
    return JSON.parse(raw) ?? [];
  } catch {
    return [];
  }
};

setTimeout(() => show("register"), 2000);

const regForm = document.querySelector("#regForm");
const regMsg = document.querySelector("#regMsg");

regForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = regForm.elements;

  try {
    if (!fields.name.value.trim()) throw new Error("Name is required");
    if (fields.password.value.length < 8) throw new Error("Password too short");
    if (fields.password.value !== fields.confirm.value) {
      throw new Error("Passwords do not match");
    }

    const email = fields.email.value.trim().toLowerCase();
    if (getUsers().some((user) => user.email === email)) {
      throw new Error("Email already used");
    }

    const users = [...getUsers(), {
      name: fields.name.value.trim(),
      email,
      password: fields.password.value,
    }];
    localStorage.setItem("users", JSON.stringify(users));
    regForm.reset();
    regMsg.textContent = "";
    show("login");
  } catch (error) {
    regMsg.textContent = error.message;
  }
});

const logForm = document.querySelector("#logForm");
const logMsg = document.querySelector("#logMsg");
const hello = document.querySelector("#welcomeText");

logForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = logForm.elements;
  const email = fields.email.value.trim().toLowerCase();
  const user = getUsers().find((savedUser) => savedUser.email === email);

  if (user?.password === fields.password.value) {
    hello.textContent = `Welcome, ${user.name}!`;
    logForm.reset();
    logMsg.textContent = "";
    show("welcome");
  } else {
    logMsg.textContent = "Wrong email or password";
  }
});

document.addEventListener("click", (event) => {
  if (event.target.id === "toLogin") {
    event.preventDefault();
    regMsg.textContent = "";
    show("login");
  }
  if (event.target.id === "toRegister") {
    event.preventDefault();
    logMsg.textContent = "";
    show("register");
  }
  if (event.target.id === "logout") show("login");
});

const root = document.documentElement;
const toggle = document.querySelector("#themeToggle");

const setTheme = (name) => {
  const dark = name === "dark";
  root.dataset.theme = name;
  toggle.textContent = dark ? "Light" : "Dark";
  toggle.setAttribute(
    "aria-label",
    dark ? "Switch to light mode" : "Switch to dark mode"
  );
  localStorage.setItem("theme", name);
};

const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme ?? (systemDark ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const dark = root.dataset.theme === "dark";
  setTheme(dark ? "light" : "dark");
});
