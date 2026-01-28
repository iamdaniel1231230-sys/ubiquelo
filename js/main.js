
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission con envío real
const cotizacionForm = document.getElementById('cotizacionForm');
if (cotizacionForm) {
    cotizacionForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        const successMsg = document.getElementById('formSuccess');
        const errorMsg = document.getElementById('formError');
        const submitBtn = this.querySelector('button[type="submit"]');
        
        // Deshabilitar botón mientras se envía
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        
        // Ocultar mensajes previos
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';
        
        try {
           
            const response = await fetch('https://formsubmit.co/ajax/ubicarglogistic@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    Nombre: data.nombre,
                    Empresa: data.empresa || 'No especificada',
                    Email: data.email,
                    Telefono: data.telefono,
                    Origen: data.origen,
                    Destino: data.destino,
                    'Tipo de Carga': data.tipoCarga,
                    'Peso (kg)': data.peso || 'No especificado',
                    'Fecha Estimada': data.fecha || 'Por definir',
                    Urgencia: data.urgencia || 'Normal',
                    Detalles: data.detalles || 'Ninguno',
                    _subject: '🚛 Nueva Cotización - TransCarga Pro',
                    _template: 'table',
                    _captcha: 'false'
                })
            });

            if (response.ok) {
                successMsg.style.display = 'block';
                this.reset();
                
                // Scroll al mensaje de éxito
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Resetear botón
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar Solicitud de Cotización';
                
                // Ocultar mensaje después de 5 segundos
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);
            } else {
                throw new Error('Error en el envío');
            }
            
        } catch (error) {
            console.error('Error:', error);
            errorMsg.style.display = 'block';
            errorMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Resetear botón
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Solicitud de Cotización';
            
            // Ocultar mensaje de error después de 5 segundos
            setTimeout(() => {
                errorMsg.style.display = 'none';
            }, 5000);
        }
        
    });
}

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(30px)';
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('.servicio-card, .flota-card, .caracteristica, .testimonio-card, .proceso-step, .valor-card').forEach(el => {
    observer.observe(el);
});

// Highlight del menú activo
const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentLocation) {
        link.classList.add('active');
    }
});



// Log para debug
console.log('Ubicarg - Website cargado correctamente ✓');