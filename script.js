document.addEventListener('DOMContentLoaded', () => {
    // Pegando as referências dos inputs do DOM
    const nameInput = document.getElementById('input-name');
    const professionInput = document.getElementById('input-profession');
    const cityInput = document.getElementById('input-city');
    const bioResult = document.getElementById('bio-result');

    // Função para gerar a biografia usando template literals
    const generateBio = () => {
        const name = nameInput.value.trim();
        const profession = professionInput.value.trim();
        const city = cityInput.value.trim();

        // Só exibe a bio se pelo menos um campo estiver preenchido
        if (!name && !profession && !city) {
            bioResult.innerHTML = 'Sua biografia gerada aparecerá aqui. Comece a digitar para ver a mágica dos <code>template literals</code> em ação!';
            bioResult.classList.add('placeholder-text');
            return;
        }

        bioResult.classList.remove('placeholder-text');

        // Valores padrão (fallbacks) caso algum campo esteja vazio para que a frase ainda faça sentido
        const nameToDisplay = name || 'Alguém incrível';
        const professionToDisplay = profession || 'profissional multitarefas';
        const cityToDisplay = city || 'uma cidade formidável';

        // ========== TEMPLATE LITERALS EM AÇÃO ==========
        // Variáveis interpoladas com ${} e formatação multilinha natural
        const bioText = `Olá, somos a equipe de talentos!
        
Muito prazer, meu nome é ${nameToDisplay}. 
Neste momento da minha carreira, atuo apaixonadamente como ${professionToDisplay}.

Costumo exercer minhas atividades ou me inspirar pela energia de ${cityToDisplay}.
Acredito que através da tecnologia e união podemos resolver problemas reais!

Fique à vontade para me contatar.`;

        // Atribuindo o resultado ao container usando textContent e white-space: pre-wrap no CSS!
        bioResult.textContent = bioText;
    };

    // Adicionando event listeners para gerar em "tempo real" a cada tecla solta ou mudança de input
    nameInput.addEventListener('input', generateBio);
    professionInput.addEventListener('input', generateBio);
    cityInput.addEventListener('input', generateBio);
});
