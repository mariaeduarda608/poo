class Produto {
    constructor(nome, cor) {
        this.nome = nome;
        this.cor = cor;
        this.estaAtivo = true;
    }

    alternarStatus() {
        this.estaAtivo = !this.estaAtivo;
    }

    atualizarPreview() {
        document.getElementById("card-nome").textContent = this.nome;

        const preview = document.getElementById("card-preview");
        preview.style.backgroundColor = this.cor;

        if (this.estaAtivo) {
            preview.style.border = "5px solid green";
        } else {
            preview.style.border = "5px dashed red";
        }
    }
}

const produto = new Produto("Nome do Produto", "#ffffff");

const nomeInput = document.getElementById("in-nome");
const corInput = document.getElementById("in-cor");
const preview = document.getElementById("card-preview");

nomeInput.addEventListener("input", () => {
    produto.nome = nomeInput.value;
    produto.atualizarPreview();
});

corInput.addEventListener("input", () => {
    produto.cor = corInput.value;
    produto.atualizarPreview();
});

preview.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    produto.alternarStatus();
    produto.atualizarPreview();
});

produto.atualizarPreview();