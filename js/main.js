// Botão do menu: no desktop esconde/mostra o menu lateral, no celular abre/fecha o offcanvas
const menuLateral = document.querySelector("aside.menu-lateral");
const botaoMenu = document.querySelector("nav.barra-navegacao .botao-menu");
const desktop = window.matchMedia("(min-width: 992px)");

if (botaoMenu && menuLateral) {
    botaoMenu.addEventListener("click", function(){
        if (desktop.matches) {
            menuLateral.classList.toggle("oculto");
        } else {
            bootstrap.Offcanvas.getOrCreateInstance(menuLateral).toggle();
        }
    });
}

// Filtro da tabela (busca por texto + situação)
const campoBusca = document.querySelector("section.painel .busca input");
const filtroSituacao = document.querySelector("section.painel .filtro-situacao");
const contador = document.querySelector("section.painel .titulo-painel span");
const corpoTabela = document.querySelector("section.painel table tbody");

if (campoBusca && filtroSituacao && contador && corpoTabela) {
    const linhas = corpoTabela.querySelectorAll("tr");
    const colunasTabela = corpoTabela.closest("table")?.querySelectorAll("thead th").length || 5;

    // Linha mostrada quando nenhum carro é encontrado
    const linhaVazia = document.createElement("tr");
    linhaVazia.className = "linha-vazia";
    linhaVazia.innerHTML = `<td colspan="${colunasTabela}">Nenhum carro encontrado</td>`;

    // Remove acentos e deixa em minúsculas para comparar os textos
    function normalizar(texto){
        return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    function filtrarTabela(){
        const termo = normalizar(campoBusca.value);
        const situacao = filtroSituacao.value;
        let visiveis = 0;

        linhas.forEach(function(linha){
            const mostrar = normalizar(linha.textContent).includes(termo) && (!situacao || linha.dataset.situacao === situacao);
            linha.hidden = !mostrar;
            if (mostrar) visiveis++;
        });

        contador.textContent = visiveis === 1 ? "1 registro encontrado" : visiveis + " registros encontrados";

        if (visiveis === 0) {
            corpoTabela.appendChild(linhaVazia);
        } else {
            linhaVazia.remove();
        }
    }

    campoBusca.addEventListener("input", filtrarTabela);
    filtroSituacao.addEventListener("change", filtrarTabela);
}

// Botão de mostrar/ocultar senha na tela de login
const botaoOlho = document.querySelector(".botao-olho");
const campoSenha = document.querySelector("#senha-login");

if (botaoOlho && campoSenha) {
    botaoOlho.addEventListener("click", function () {
        campoSenha.type = campoSenha.type === "password" ? "text" : "password";
    });
}

// linha para não resetar a pagina 
const modalReservar = document.querySelector("#modal-reservar");
const modalEnviado = document.querySelector("#modal-enviado");
const formularioModal = modalReservar?.querySelector(".formulario-modal");

if (modalReservar && formularioModal) {
    formularioModal.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (modalEnviado) {
            const mensagemEnviado = modalEnviado.querySelector(".mensagem-enviado");
            const carroSelecionado = formularioModal.querySelector('input[name="carro"]:checked');

            if (mensagemEnviado && carroSelecionado) {
                mensagemEnviado.textContent = carroSelecionado.value === "carro-2"
                    ? "Roberto foi avisado e vai responder se pode emprestar o Carro 2."
                    : "Fernanda foi avisada e vai responder se pode emprestar o Carro 1.";
            }

            modalReservar.addEventListener("hidden.bs.modal", function () {
                bootstrap.Modal.getOrCreateInstance(modalEnviado).show();
            }, { once: true });
        }

        bootstrap.Modal.getOrCreateInstance(modalReservar).hide();
        formularioModal.reset();
    });
}

// linha checklist
const modalChecklist = document.querySelector("#modal-checklist");

if (modalChecklist) {
    const formularioChecklist = modalChecklist.querySelector(".formulario-checklist");
    const campoFoto = modalChecklist.querySelector('.botao-anexar-foto input[type="file"]');
    const textoFoto = modalChecklist.querySelector(".botao-anexar-foto span");

    campoFoto.addEventListener("change", function () {
        textoFoto.textContent = campoFoto.files.length > 0
            ? "Foto anexada: " + campoFoto.files[0].name
            : "Anexar foto";
    });

    formularioChecklist.addEventListener("submit", function (evento) {
        evento.preventDefault();
        bootstrap.Modal.getOrCreateInstance(modalChecklist).hide();
        formularioChecklist.reset();
        textoFoto.textContent = "Anexar foto";
    });
}

// linha modal emprestimo
const modalEmprestimo = document.querySelector("#modal-emprestimo");

if (modalEmprestimo) {
    modalEmprestimo.querySelector(".botao-aprovar").addEventListener("click", function () {
        bootstrap.Modal.getOrCreateInstance(modalEmprestimo).hide();
    });
}

// linha modal emprestimo recusa
const modalRecusa = document.querySelector("#modal-recusa");

if (modalRecusa) {
    const formularioRecusa = modalRecusa.querySelector(".formulario-recusa");

    modalRecusa.querySelector(".botao-aprovar").addEventListener("click", function () {
        bootstrap.Modal.getOrCreateInstance(modalRecusa).hide();
        formularioRecusa.reset();
    });

    formularioRecusa.addEventListener("submit", function (evento) {
        evento.preventDefault();
        bootstrap.Modal.getOrCreateInstance(modalRecusa).hide();
        formularioRecusa.reset();
    });
}

// linha modal manutenção
const modalManutencao = document.querySelector("#modal-manutencao");

if (modalManutencao) {
    const formularioManutencao = modalManutencao.querySelector(".formulario-manutencao");
    const campoFoto = modalManutencao.querySelector('.botao-anexar-foto input[type="file"]');
    const textoFoto = modalManutencao.querySelector(".botao-anexar-foto span");

    campoFoto.addEventListener("change", function () {
        textoFoto.textContent = campoFoto.files.length > 0
            ? "Foto anexada: " + campoFoto.files[0].name
            : "Anexar foto";
    });

    formularioManutencao.addEventListener("submit", function (evento) {
        evento.preventDefault();
        bootstrap.Modal.getOrCreateInstance(modalManutencao).hide();
        formularioManutencao.reset();
        textoFoto.textContent = "Anexar foto";
    });
}