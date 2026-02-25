// Lista de todas as imagens do carrossel
const imagens = [
    "../img/servicos/foto1.jpg",
    "../img/servicos/foto2.jpg",
    "../img/servicos/foto3.jpg",
    "../img/servicos/foto4.jpg",
    "../img/servicos/foto5.jpg",
    "../img/servicos/foto6.jpg",
    "../img/servicos/outro1.jpg",
    "../img/servicos/outro2.jpg",
    "../img/servicos/outro3.jpg",
    "../img/servicos/outro4.jpg",
    "../img/servicos/outro5.jpg",
    "../img/servicos/outro6.jpg"
];

let indiceAtual = 0; // controla qual imagem está aberta

// Abrir modal
function openModal(index) {
    indiceAtual = index;
    const modal = document.getElementById("myModal");
    const modalImage = document.getElementById("modalImage");

    modal.style.display = "block";
    modalImage.src = imagens[indiceAtual];
}

// Fechar modal
function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

// Mudar imagem (prev/next)
function changeImage(direction) {
    indiceAtual += direction;

    // loop infinito (vai do último para o primeiro e vice-versa)
    if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1;
    } else if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    document.getElementById("modalImage").src = imagens[indiceAtual];
}

// Fechar clicando fora da imagem
window.onclick = function(event) {
    const modal = document.getElementById("myModal");
    if (event.target === modal) {
        closeModal();
    }
};

// Suporte para teclado
document.addEventListener("keydown", function(event) {
    const modal = document.getElementById("myModal");
    if (modal.style.display === "block") {
        if (event.key === "Escape") {
            closeModal();
        } else if (event.key === "ArrowLeft") {
            changeImage(-1);
        } else if (event.key === "ArrowRight") {
            changeImage(1);
        }
    }
});
