// Alternar para tela de cadastro
function showRegister() {
    document.getElementById("loginBox").classList.add("is-hidden");
    setTimeout(() => {
        document.getElementById("registerBox").classList.remove("is-hidden");
    }, 60);

    document.getElementById("errorMsgLogin").textContent = "";
    document.getElementById("errorMsgRegister").textContent = "";
}

// Alternar para tela de login
function showLogin() {
    document.getElementById("registerBox").classList.add("is-hidden");
    setTimeout(() => {
        document.getElementById("loginBox").classList.remove("is-hidden");
    }, 60);

    document.getElementById("errorMsgLogin").textContent = "";
    document.getElementById("errorMsgRegister").textContent = "";
}

// Registrar usuário
function registerUser() {
    const user = document.getElementById("regUser").value.trim();
    const pass = document.getElementById("regPass").value.trim();
    const error = document.getElementById("errorMsgRegister");

    if (user === "" || pass === "") {
        error.textContent = "Preencha todos os campos!";
        return;
    }

    localStorage.setItem("iotUser", user);
    localStorage.setItem("iotPass", pass);

    error.style.color = "#00ff80";
    error.textContent = "Cadastro realizado com sucesso!";

    setTimeout(() => {
        showLogin();
    }, 1200);
}

// Login
function login() {
    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();
    const error = document.getElementById("errorMsgLogin");

    const savedUser = localStorage.getItem("iotUser");
    const savedPass = localStorage.getItem("iotPass");

    if (!savedUser || !savedPass) {
        error.textContent = "Nenhum usuário cadastrado!";
        return;
    }

    if (user === savedUser && pass === savedPass) {
        window.location.href = "iot.html";
    } else {
        error.textContent = "Usuário ou senha incorretos!";
    }
}

// Logout
function logout() {
    window.location.href = "index.html";
}



function changeImage(inputId, imgId) {
    const link = document.getElementById(inputId).value;
    const img = document.getElementById(imgId);

    if (link.trim() === "") return;

    img.src = link;
}
