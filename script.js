 // Smooth scroll for anchor links

  document.querySelectorAll('.nav-links a, .btn-primary[href="#work"], .btn-outline[href="#contact"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();

        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Simple contact form feedback (no actual backend)
  const form = document.getElementById('simpleContactForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('name').value.trim();
    const emailInput = document.getElementById('email').value.trim();

    if (!nameInput || !emailInput) {
      feedback.textContent = 'Please fill in name and email.';
      feedback.style.color = '#b91c1c';
      setTimeout(() => { feedback.textContent = ''; }, 2500);
      return;
    }

    // simulate sending
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      feedback.textContent = `✨ Thanks ${nameInput}! I'll get back to you soon.`;
      feedback.style.color = '#0f766e';
      form.reset();
      btn.innerText = originalText;
      btn.disabled = false;
      setTimeout(() => { feedback.textContent = ''; }, 3500);
    }, 800);
  });

  // subtle scroll effect for navbar background
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.03)';
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
      navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
      navbar.style.background = 'rgba(255, 255, 255, 0.96)';
    }
  });