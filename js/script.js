function abrirWhatsappCurso() {
            // --- COLOQUE O NÚMERO AQUI (DDD + Número) ---
            const numeroTelefone = "5532988928996"; 
            const mensagem = "Olá Iago! Tenho interesse no curso Intelligent Cut Education. Gostaria de saber mais sobre as turmas e valores.";
            const url = `https://wa.me/${numeroTelefone}?text=${encodeURIComponent(mensagem)}`;
            window.open(url, '_blank');
        }