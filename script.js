const firebaseConfig = {
    apiKey: "AIzaSyCcsE7SX55-GnMElJujEMsqZHfQiSwtfyQ",
    authDomain: "atividade-marcos-87585.firebaseapp.com",
    projectId: "atividade-marcos-87585",
    storageBucket: "atividade-marcos-87585.firebasestorage.app",
    messagingSenderId: "59921374359",
    appId: "1:59921374359:web:564cd409649a8ca38b5dd2",
    measurementId: "G-D5LBFX8WTL"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

const usernameDisplay = document.getElementById('username-display');
const logoutButton = document.getElementById('logout-button');
const resultadoDiv = document.getElementById('Resultado');
const statusButtons = document.querySelectorAll('.status-button');

auth.onAuthStateChanged((user) => {
    if (user) {
        usernameDisplay.textContent = user.email;
        resetTimer();
    } else {
        window.location.href = 'login.html';
    }
});

logoutButton.addEventListener('click', () => {
    auth.signOut().then(() => {
        console.log('Usuário deslogado');
    }).catch((error) => {
        console.error('Erro ao deslogar:', error);
    });
});

let inactivityTimer;

const resetTimer = () => {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        alert("Sessão expirada por inatividade.");
        auth.signOut();
    }, 60000);
};

window.addEventListener('mousemove', resetTimer);
window.addEventListener('keypress', resetTimer);
window.addEventListener('click', resetTimer);
window.addEventListener('scroll', resetTimer);

statusButtons.forEach(button => {
    button.addEventListener('click', async () => {
        const status = button.getAttribute('data-status');
        resultadoDiv.innerHTML = `Buscando resultado para o status ${status}...`;
        try {
            const response = await fetch(`https://http.dev/${status}`);
            
            resultadoDiv.innerHTML = `
                <p><strong>Código:</strong> ${response.status}</p>
                <p><strong>Status:</strong> ${response.statusText}</p>
                <p><strong>URL da Rota:</strong> ${response.url}</p>
            `;
        } catch (error) {
            resultadoDiv.innerHTML = `<p style="color: red;">Erro ao acessar a rota.</p>`;
        }
    });
});