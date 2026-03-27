// Salva o perfil ativo no localStorage ao clicar
document.addEventListener('DOMContentLoaded', function() {
	const links = document.querySelectorAll('.profile-link');
	links.forEach(link => {
		link.addEventListener('click', function() {
			const nome = this.getAttribute('data-nome');
			const imagem = this.getAttribute('data-imagem');
			localStorage.setItem('perfilAtivoNome', nome);
			localStorage.setItem('perfilAtivoImagem', imagem);
		});
	});
});
