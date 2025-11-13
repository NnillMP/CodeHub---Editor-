
        // Elementos do DOM para o Editor
const htmlCodeTextarea = document.getElementById('htmlCode');
const previewFrame = document.getElementById('previewFrame');

// Atualizar preview quando a página carrega
window.onload = function() {
    updatePreview();
};

// Função para atualizar o preview
function updatePreview() {
    const htmlCode = htmlCodeTextarea.value;
    const previewDocument = previewFrame.contentDocument || previewFrame.contentWindow.document;

    // Estilo escuro que será injetado junto com o HTML
    const darkStyle = `
        <style>
            body {
                background-color: #121212;
                color: #e0e0e0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                padding: 20px;
            }
            h1, h2, h3, p {
                color: #e0e0e0;
            }
            a { color: #60a5fa; }
        </style>
    `;

    previewDocument.open();
    previewDocument.write(darkStyle + htmlCode);
    previewDocument.close();
}

// Função para inserir exemplos
function insertExample(exampleCode) {
    const currentCode = htmlCodeTextarea.value;
    const newCode = currentCode + '\n' + exampleCode;
    htmlCodeTextarea.value = newCode;
    updatePreview();
    
    // Foco no textarea e rolar para o final
    htmlCodeTextarea.focus();
    htmlCodeTextarea.scrollTop = htmlCodeTextarea.scrollHeight;
}

// Função para exportar HTML
function exportHTML() {
    const htmlCode = htmlCodeTextarea.value;
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meu-site.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Atualizar preview automaticamente enquanto digita
htmlCodeTextarea.addEventListener('input', updatePreview);

// Função corrigida para alternar abas
function switchTab(tabName) {
    // Esconder todas as abas
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));

    // Remover classe active dos botões
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => button.classList.remove('active'));

    // Mostrar aba selecionada
    document.getElementById(tabName).classList.add('active');

    // Ativar botão correspondente (busca pelo texto do onclick para simplicidade)
    const activeButton = Array.from(tabButtons).find(btn => btn.getAttribute('onclick').includes(tabName));
    if (activeButton) {
        activeButton.classList.add('active');
    }

    // Se for a aba editor, atualizar preview
    if (tabName === 'editor') {
        updatePreview();
    }
}
// Função de deslogar
function logout() {
    if (confirm("Tem certeza que deseja sair?")) {
        // Redirecionar para uma tela de login (simulada)
        window.location.href = "menu.html"; // ou substitua pela URL real
    }
}

