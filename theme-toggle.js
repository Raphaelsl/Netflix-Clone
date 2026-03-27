// Dark/Light mode toggle
(function() {
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'theme-toggle';
    toggleBtn.setAttribute('aria-label', 'Alternar tema');
    toggleBtn.innerText = '🌙';
    toggleBtn.style.position = 'fixed';
    toggleBtn.style.top = '1rem';
    toggleBtn.style.right = '1rem';
    toggleBtn.style.zIndex = '1000';
    toggleBtn.style.padding = '0.5rem 0.7rem';
    toggleBtn.style.borderRadius = '50%';
    toggleBtn.style.border = 'none';
    toggleBtn.style.background = '#222';
    toggleBtn.style.color = '#fff';
    toggleBtn.style.fontSize = '1.5rem';
    toggleBtn.style.cursor = 'pointer';
    document.body.appendChild(toggleBtn);

    function setTheme(theme) {
        if (theme === 'light') {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            toggleBtn.innerText = '🌙';
        } else {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            toggleBtn.innerText = '☀️';
        }
        localStorage.setItem('theme', theme);
    }

    toggleBtn.addEventListener('click', function() {
        if (document.body.classList.contains('dark-mode')) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    });

    // Inicialização
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        setTheme('light');
    } else {
        setTheme('dark');
    }
})();
