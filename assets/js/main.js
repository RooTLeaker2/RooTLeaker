function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function copyText(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('کپی شد!');
        if (btn) {
            const icon = btn.querySelector('i');
            const originalClass = icon.className;

            btn.classList.add('copied');
            icon.style.opacity = '0';

            setTimeout(() => {
                icon.className = 'fas fa-check';
                icon.style.opacity = '1';
            }, 200);

            setTimeout(() => {
                icon.style.opacity = '0';
                setTimeout(() => {
                    btn.classList.remove('copied');
                    icon.className = originalClass;
                    icon.style.opacity = '1';
                }, 200);
            }, 1800);
        }
    }).catch(err => {
        console.error('Error in copying: ', err);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});