const login = document.querySelector("#login");
const togglebtns = login.querySelectorAll(".togglebtns button");
const registercontainer = login.querySelector(".register-container");
togglebtns.forEach((element) => {
  element.classList.remove("selected");

  const logincontainer = login.querySelector(".login-container");
  registercontainer.style.display = "none";
  togglebtns.forEach((btn) => {
    if (btn.textContent === "Autentificare") {
      btn.classList.add("selected");
    } else {
      btn.classList.remove("selected");
    }
  });
  element.addEventListener("click", toggle);
  function toggle() {
    togglebtns.forEach((btn) => btn.classList.remove("selected"));
    if (element.textContent === "Autentificare") {
      togglebtns.forEach((btn) => {
        if (btn.textContent === "Autentificare") btn.classList.add("selected");
      });

      registercontainer.style.display = "none";
      logincontainer.style.display = "flex";
    } else if (element.textContent === "Creează cont") {
      togglebtns.forEach((btn) => {
        if (btn.textContent === "Creează cont") btn.classList.add("selected");
      });

      registercontainer.style.display = "flex";
      logincontainer.style.display = "none";
    }
  }
});
const registerinputs = document.querySelector(".registerinputs");
const loginputs = document.querySelector(".loginputs");

const loginform = document.querySelectorAll(".loginform-container input");
loginform.forEach((element) => {
  element.addEventListener("input", pass);
  function pass() {
    if (element.type == "password") {
      const eye = document.querySelector(".fa-eye");
      const lock = document.querySelector(".fa-lock");
      lock.addEventListener("click", sterge);
      eye.addEventListener("click", afisare);
      let folosit = false;
      function afisare() {
        if (folosit === false) {
          element.type = "text";
          folosit = true;
        } else {
          element.type = "password";
          folosit = false;
        }
      }
      function sterge() {
        element.value = "";
      }
    }
  }
});
loginputs.addEventListener("submit", logform);
function logform(event) {
  event.preventDefault();

  let emailValue = "";
  let passwordValue = "";
  let isRememberChecked = false;

  loginform.forEach((element) => {
    if (element.type === "email") {
      emailValue = element.value;
      sessionStorage.setItem("email", emailValue);
    }

    if (element.type === "password") {
      passwordValue = element.value;
    }

    if (element.type === "checkbox") {
      isRememberChecked = element.checked;
    }
  });

  if (isRememberChecked) {
    localStorage.setItem("email", emailValue);
    localStorage.setItem("password", passwordValue);
  } else {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
  }

  event.target.reset();
}

function loadloginform() {
  loginform.forEach((element) => {
    if (element.type === "email") {
      element.value = sessionStorage.getItem(element.type);
    }
  });
}

loadloginform();
const registerforms = document.querySelectorAll(".registerinput-container");
registerforms.forEach((element) => {
  let input = element.querySelector("input");
  input.addEventListener("input", pass);
  function pass() {
    if (input.type == "password") {
      const eye = element.querySelector(".fa-eye");
      const lock = element.querySelector(".fa-lock");
      lock.addEventListener("click", sterge);
      eye.addEventListener("click", afisare);
      let folosit = false;
      function afisare() {
        if (folosit === false) {
          input.type = "text";
          folosit = true;
        } else {
          input.type = "password";
          folosit = false;
        }
      }
      function sterge() {
        input.value = "";
      }
    }
  }
});
const registerform = document.querySelector(".registerinputs");
const messagecontainer = document.createElement("div");
const message = document.createElement("p");
registerform.addEventListener("submit", registererform);
let passwords = [],
  ok;
let lastpass,
  use = false;
function registererform(event) {
  event.preventDefault();
  registerforms.forEach((element) => {
    let input = element.querySelector("input");

    if (input.type === "email") {
      sessionStorage.setItem("email", input.value);
    } else if (input.type === "name") {
      sessionStorage.setItem("name", input.value);
    } else if (input.type === "password") {
      passwords.push(input.value);
    }
  });
  if (passwords[0] === passwords[passwords.length - 1]) {
    ok = true;
    console.log(ok);
  } else {
    ok = false;
  }
  if (ok === true) {
    passwords.length = 0;
    event.target.reset();
    messagecontainer.remove();
  } else {
    registercontainer.classList.add("wrong-details");
    setTimeout(() => {
      registercontainer.classList.remove("wrong-details");
    }, 500);
    if (use === false) {
      messagecontainer.classList.add("message-order");
      messagecontainer.style.backgroundColor = "#fee2e2";
      messagecontainer.style.color = "#e60c0c ";
      messagecontainer.style.border = "1px solid #fca5a5";
      registercontainer.append(messagecontainer);
      message.textContent = "Parolele nu coincid";
      messagecontainer.append(message);
      use = true;
    }
    console.log(passwords);
    passwords.length = 0;
  }
}
