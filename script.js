const subCategories = {
    'seguranca': [
        "Maus-tratos a animais",
        "Violência contra a mulher",
        "Violência contra crianças",
        "Violência contra idosos",
        "Furto/Roubo",
        "Drogas",
        "Atividade suspeita"
    ],
    'direitos': [
        "Assédio moral/sexual",
        "Bullying/Cyberbullying",
        "Discriminação",
        "Direitos humanos",
        "Denúncia institucional"
    ],
    'meioambiente': [
        "Crimes ambientais",
        "Perturbação do sossego",
        "Situações de risco"
    ],
    'cidade': [
        "Infraestrutura urbana",
        "Serviços públicos",
        "Transporte e trânsito",
        "Irregularidades escolares"
    ]
};

const reportsDB = {
    'DEN-12345678': { status: 'recebida' }
};

function handleCategoryChange() {
    const mainVal = document.getElementById('main-category').value;
    const container = document.getElementById('sub-category-container');
    const subSelect = document.getElementById('sub-category');

    if (mainVal && subCategories[mainVal]) {
        subSelect.innerHTML = '<option value="">Escolha o tipo específico...</option>';
        subCategories[mainVal].forEach(item => {
            const opt = document.createElement('option');
            opt.value = item;
            opt.textContent = item;
            subSelect.appendChild(opt);
        });
        container.classList.remove('step-hidden');
    } else {
        container.classList.add('step-hidden');
    }
}

function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(s => s.classList.add('step-hidden'));
    document.getElementById('section-' + sectionId).classList.remove('step-hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function submitReport() {
    const cat = document.getElementById('main-category').value;
    const sub = document.getElementById('sub-category').value;
    const bairro = document.getElementById('input-bairro').value;
    const relato = document.getElementById('relato').value;
    
    if(!cat || !sub || !bairro || !relato) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    const protocol = `DEN-${Math.floor(10000000 + Math.random() * 90000000)}`;
    reportsDB[protocol] = { status: 'recebida' };

    document.getElementById('report-content').classList.add('step-hidden');
    document.getElementById('report-success').classList.remove('step-hidden');
    document.getElementById('display-protocol').innerText = protocol;
}

function checkStatus() {
    const protocol = document.getElementById('status-protocol-input').value.toUpperCase().trim();
    const resultBox = document.getElementById('status-result');
    const errorBox = document.getElementById('status-error');
    
    resultBox.classList.add('step-hidden');
    errorBox.classList.add('step-hidden');

    if (reportsDB[protocol]) {
        document.getElementById('res-protocol').innerText = protocol;
        document.getElementById('res-badge').innerText = reportsDB[protocol].status;
        renderTimeline();
        resultBox.classList.remove('step-hidden');
    } else {
        errorBox.classList.remove('step-hidden');
    }
}

function renderTimeline() {
    const steps = [
        { title: "Denúncia Recebida", desc: "Processada com sucesso." },
        { title: "Em Análise", desc: "Validando informações." },
        { title: "Encaminhada", desc: "Enviada aos órgãos." },
        { title: "Concluída", desc: "Caso finalizado." }
    ];
    
    const container = document.getElementById('timeline');
    container.innerHTML = steps.map((s, i) => `
        <div class="flex items-center space-x-4 ${i === 0 ? 'opacity-100' : 'opacity-30'}">
            <div class="w-10 h-10 rounded-full flex items-center justify-center ${i === 0 ? 'bg-green-500' : 'bg-gray-400'} text-white shadow">
                <i class="fas ${i === 0 ? 'fa-check' : 'fa-circle'}"></i>
            </div>
            <div>
                <h5 class="font-bold">${s.title}</h5>
                <p class="text-xs text-gray-400 italic">${s.desc}</p>
            </div>
        </div>
    `).join('');
}