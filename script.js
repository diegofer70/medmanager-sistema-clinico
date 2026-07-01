// --- BANCO DE DADOS MOCK (Simulação) ---
const DATA = {
    usuarios: { email: "demo@medmanager.com", senha: "123456" },
    agendamentos: [
        { id: 1, hora: "09:00", paciente: "Mariana Souza", motivo: "Retorno Pós-Cirúrgico", status: "confirmado", diaSemana: "Segunda" },
        { id: 2, hora: "10:30", paciente: "Carlos Roberto", motivo: "Consulta Geral", status: "confirmado", diaSemana: "Segunda" },
        { id: 3, hora: "13:15", paciente: "Ana Beatriz Ramos", motivo: "Avaliação de Exames", status: "pendente", diaSemana: "Terça" },
        { id: 4, hora: "14:00", paciente: "Diego Oliveira", motivo: "Primeira Consulta", status: "confirmado", diaSemana: "Quarta" },
        { id: 5, hora: "16:30", paciente: "Juliana Mendes", motivo: "Acompanhamento", status: "confirmado", diaSemana: "Sexta" }
    ],
    pacientes: [
        {
            id: "p1",
            nome: "Mariana Souza",
            idade: 28,
            cpf: "123.456.789-00",
            historico: [
                { data: "15/05/2026", queixa: "Dor lombar persistente", conduta: "Prescrito analgésico e indicado 10 sessões de fisioterapia." },
                { data: "30/06/2026", queixa: "Retorno pós-fisioterapia", conduta: "Melhora de 80% do quadro. Liberada para exercícios leves." }
            ]
        },
        {
            id: "p2",
            nome: "Carlos Roberto",
            idade: 45,
            cpf: "987.654.321-11",
            historico: [
                { data: "12/04/2026", queixa: "Checkup anual / Hipertensão", conduta: "Ajuste na dosagem do Losartana. Solicitado exames de sangue." }
            ]
        },
        {
            id: "p3",
            nome: "Ana Beatriz Ramos",
            idade: 34,
            cpf: "456.123.789-22",
            historico: [
                { data: "20/06/2026", queixa: "Cansaço extremo e insônia", conduta: "Solicitado perfil tireoidiano e hemograma completo." }
            ]
        }
    ],
    // Adicione isso dentro do objeto DATA existente no topo do seu script.js:
    conversas: {
        "p1": [
            { remetente: "paciente", texto: "Olá, gostaria de confirmar se meu retorno amanhã continua de pé.", hora: "14:20" },
            { remetente: "clinica", texto: "Olá Mariana! Sim, confirmadíssimo às 09:00 com o Dr. Alexandre.", hora: "14:25" },
            { remetente: "paciente", texto: "Perfeito, obrigada!", hora: "14:26" }
        ],
        "p2": [
            { remetente: "clinica", texto: "Seu Carlos, os exames solicitados ficaram prontos?", hora: "09:00" },
            { remetente: "paciente", texto: "Bom dia, peguei ontem. Vou levar na consulta.", hora: "10:12" }
        ],
        "p3": []
    }
}; 1

// --- CONTROLE DE ROTAS E AUTENTICAÇÃO ---
const loginForm = document.getElementById('login-form');
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const logoutBtn = document.getElementById('logout-btn');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === DATA.usuarios.email && password === DATA.usuarios.senha) {
        loginScreen.classList.remove('active');
        dashboardScreen.classList.add('active');
        inicializarDashboard();
    } else {
        alert('Credenciais inválidas! Use as credenciais informadas no rodapé.');
    }
});

logoutBtn.addEventListener('click', () => {
    dashboardScreen.classList.remove('active');
    loginScreen.classList.add('active');
});

// --- SISTEMA DE TABS (Navegação Interna) ---
const menuItems = document.querySelectorAll('.menu-item');
const tabContents = document.querySelectorAll('.tab-content');
const pageTitle = document.getElementById('page-title');

menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove classes ativas de tudo
        menuItems.forEach(i => i.classList.remove('active'));
        tabContents.forEach(tc => tc.classList.remove('active'));

        // Ativa item clicado
        item.classList.add('active');
        const targetTab = item.getAttribute('data-tab');
        document.getElementById(targetTab).classList.add('active');

        // Altera título dinamicamente
        pageTitle.textContent = item.textContent.trim();
    });
});

// --- INICIALIZAÇÃO E RENDERIZAÇÃO DE DADOS ---
function inicializarDashboard() {
    renderizarAgendaDia();
    renderizarVisaoSemanal();
    renderizarListaPacientes();

    // Setar Data de hoje no Dashboard
    const hoje = new Date();
    document.getElementById('current-date').textContent = hoje.toLocaleDateString('pt-BR');
}

function inicializarDashboard() {
    renderizarAgendaDia();
    renderizarVisaoSemanal();
    renderizarListaPacientes();
    renderizarListaChat(); // <-- Nova função

    const hoje = new Date();
    document.getElementById('current-date').textContent = hoje.toLocaleDateString('pt-BR');
}

// 1. Renderiza Agenda do Dia (Fictício considerando hoje como "Segunda-feira" para demonstração)
function renderizarAgendaDia() {
    const container = document.getElementById('daily-appointments');
    container.innerHTML = "";

    // Filtra apenas as de Segunda para popular a listagem diária padrão
    const hojeApts = DATA.agendamentos.filter(a => a.diaSemana === "Segunda");

    if (hojeApts.length === 0) {
        container.innerHTML = "<p style='padding: 1rem; color: var(--text-muted);'>Nenhuma consulta agendada para hoje.</p>";
        return;
    }

    hojeApts.forEach(apt => {
        container.innerHTML += `
            <div class="appointment-item">
                <div class="apt-time">${apt.hora}</div>
                <div class="apt-details">
                    <h4>${apt.paciente}</h4>
                    <p>${apt.motivo}</p>
                </div>
                <div>
                    <span class="status-badge ${apt.status}">${apt.status.toUpperCase()}</span>
                </div>
            </div>
        `;
    });
}

// 2. Renderiza Visão Semanal (Grid de Colunas)
function renderizarVisaoSemanal() {
    const calendar = document.getElementById('weekly-calendar');
    calendar.innerHTML = "";

    const dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

    dias.forEach(dia => {
        const aptsDoDia = DATA.agendamentos.filter(a => a.diaSemana === dia);
        let htmlAgendamentos = "";

        aptsDoDia.forEach(apt => {
            htmlAgendamentos += `
                <div class="mini-apt">
                    <span class="time">${apt.hora}</span>
                    <strong>${apt.paciente}</strong>
                    <span style="display:block; font-size:10px; color:gray">${apt.motivo}</span>
                </div>
            `;
        });

        calendar.innerHTML += `
            <div class="day-column">
                <div class="day-header">${dia}</div>
                <div class="day-body">
                    ${htmlAgendamentos || '<span style="font-size: 11px; color: var(--text-muted)">Sem agendamentos</span>'}
                </div>
            </div>
        `;
    });
}

// 3. Renderiza Lista de Pacientes e controle do Prontuário
function renderizarListaPacientes(filtro = "") {
    const ul = document.getElementById('patients-list-ul');
    ul.innerHTML = "";

    const filtrados = DATA.pacientes.filter(p => p.nome.toLowerCase().includes(filtro.toLowerCase()));

    filtrados.forEach(p => {
        const li = document.createElement('li');
        li.className = "patient-item";
        li.textContent = p.nome;
        li.addEventListener('click', () => {
            // Remove active de outros itens da lista
            document.querySelectorAll('.patient-item').forEach(item => item.classList.remove('active'));
            li.classList.add('active');
            abrirProntuario(p);
        });
        ul.appendChild(li);
    });
}

// Mecanismo de Busca de Pacientes
document.getElementById('search-patient').addEventListener('input', (e) => {
    renderizarListaPacientes(e.target.value);
});

// Exibe os prontuários históricos do paciente selecionado
function abrirProntuario(paciente) {
    const view = document.getElementById('medical-record-view');

    let historicoHTML = "";
    paciente.historico.forEach(h => {
        historicoHTML += `
            <div class="timeline-item">
                <div class="timeline-date">${h.data}</div>
                <div style="margin-top: 0.5rem;">
                    <strong>Queixa Principal:</strong> <p style="margin-bottom:0.5rem; color: #475569;">${h.queixa}</p>
                    <strong>Conduta Médica:</strong> <p style="color: #475569;">${h.conduta}</p>
                </div>
            </div>
        `;
    });

    view.innerHTML = `
        <div class="record-header">
            <h2>Prontuário Médico</h2>
            <hr style="margin: 1rem 0; border: 0; border-top: 1px solid var(--border);">
            <div class="record-header-info">
                <div><strong>Nome:</strong> ${paciente.nome}</div>
                <div><strong>Idade:</strong> ${paciente.idade} anos</div>
                <div><strong>CPF:</strong> ${paciente.cpf}</div>
                <div><strong>Identificador:</strong> #REG-${paciente.id.toUpperCase()}</div>
            </div>
        </div>
        <div class="record-body">
            <h3>Histórico de Evoluções</h3>
            <br>
            <div class="timeline">
                ${historicoHTML}
            </div>
        </div>
    `;
}

// Variável para guardar qual chat está aberto no momento
let pacienteChatAtivoId = null;

// 1. Renderiza a lista de pacientes na barra lateral do chat
function renderizarListaChat() {
    const container = document.getElementById('chat-users-list');
    container.innerHTML = "";

    DATA.pacientes.forEach(p => {
        const historicoChat = DATA.conversas[p.id] || [];
        // Pega a última mensagem para exibir um resumo embaixo do nome
        const ultimaMsg = historicoChat.length > 0 ? historicoChat[historicoChat.length - 1].texto : "Nenhuma mensagem histórica.";

        const item = document.createElement('div');
        item.className = `chat-user-item ${pacienteChatAtivoId === p.id ? 'active' : ''}`;
        item.innerHTML = `
            <div class="avatar">${p.nome.split(" ").map(n => n[0]).join("").substring(0, 2)}</div>
            <div class="chat-user-info">
                <h4>${p.nome}</h4>
                <p>${ultimaMsg}</p>
            </div>
        `;

        item.addEventListener('click', () => {
            pacienteChatAtivoId = p.id;
            // Atualiza os estados visuais dos itens da lista
            document.querySelectorAll('.chat-user-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            abrirJanelaConversa(p);
        });

        container.appendChild(item);
    });
}

// 2. Abre a conversa do paciente selecionado à direita
function abrirJanelaConversa(paciente) {
    const janela = document.getElementById('chat-window');
    const mensagens = DATA.conversas[paciente.id] || [];

    let mensagensHTML = "";
    mensagens.forEach(m => {
        const classeRemetente = m.remetente === 'clinica' ? 'sent' : 'received';
        mensagensHTML += `
            <div class="msg-bubble ${classeRemetente}">
                <p>${m.texto}</p>
                <span class="msg-time">${m.hora}</span>
            </div>
        `;
    });

    janela.innerHTML = `
        <div class="chat-header">
            <div class="avatar">${paciente.nome.split(" ").map(n => n[0]).join("").substring(0, 2)}</div>
            <div>
                <strong style="display:block;">${paciente.nome}</strong>
                <span style="font-size: 0.75rem; color: #16a34a;"><i class="fa-solid fa-circle" style="font-size:8px;"></i> Paciente Online</span>
            </div>
        </div>
        <div class="chat-messages" id="chat-messages-box">
            ${mensagensHTML || '<p style="text-align:center; color:gray; font-size:13px; margin-top:2rem;">Inicie uma conversa com o paciente.</p>'}
        </div>
        <div class="chat-input-area">
            <input type="text" id="chat-input-field" placeholder="Digite uma mensagem para o WhatsApp do paciente...">
            <button class="btn-send" id="chat-send-btn"><i class="fa-solid fa-paper-plane"></i></button>
        </div>
    `;

    // Rola o chat para o fim das mensagens
    const box = document.getElementById('chat-messages-box');
    box.scrollTop = box.scrollHeight;

    // Adiciona evento de envio de mensagem
    document.getElementById('chat-send-btn').addEventListener('click', enviarMensagemChat);
    document.getElementById('chat-input-field').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') enviarMensagemChat();
    });
}

// 3. Processa a mensagem enviada pela clínica
function enviarMensagemChat() {
    const input = document.getElementById('chat-input-field');
    const texto = input.value.trim();

    if (!texto || !pacienteChatAtivoId) return;

    const agora = new Date();
    const horaFormatada = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    // Salva a mensagem no banco de dados fictício
    DATA.conversas[pacienteChatAtivoId].push({
        remetente: "clinica",
        texto: texto,
        hora: horaFormatada
    });

    // Limpa o input
    input.value = "";

    // Atualiza a tela de conversas e a listagem da esquerda (para atualizar o resumo)
    const pacienteAtual = DATA.pacientes.find(p => p.id === pacienteChatAtivoId);
    abrirJanelaConversa(pacienteAtual);
    renderizarListaChat();
}