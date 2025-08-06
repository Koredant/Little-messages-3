document.addEventListener('DOMContentLoaded', () => {
    const numeroInput = document.getElementById('numeroInput');
    const enviarBtn = document.getElementById('enviarBtn');

    const customModal = document.getElementById('customModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalOkBtn = document.getElementById('modalOkBtn');
    const closeBtn = document.querySelector('.close-btn');

    const frasesCute = [
        "Los dias malos son como la noche, mientras mas negras mas brillan las estrellas. Recuerda abrir las ventanas para recordar que el dolor no es para siempre.",
        "Espero recuerdes que eres la representacion de que se puede ser naturalmente loca y hermosa al mismo tiempo.",
        "Tomando en cuenta que los ojos son la ventana del alma, seguro es la ventana de un hermoso castillo de jade acaramelado, que hermosos son.",
        "Verte sonreir (asi de alocada) es algo gratificante, que nada apague tu sonrisa.",
        "Las cosas que intentan apagar tu brillo demuestran lo mucho que tu presencia las amenaza.",
        "Si un dia sientes que no puedes seguir, tienes todo el derecho de descansar un dia, has dado tanto de ti en otros que es normal no poder seguir aveces.",
        "Recuerda que eres el Verb To Be de *Comestible* 7w7.",
        "Estar hablando contigo es el recordatorio de que lo agrio y lo dulce si puede exisitir en un platillo sabroso.",
        "Cada paso que des, es uno mas cerca de cosas buenas por venir, se que podras con ellas :,3",
        "Tu creatividad es motivo de risa, aunque tu sentido del humor esta roto, es bonito ver lo creativo de tus chistes.",
        "Tener un jardin con muchas plantas y flores seria lo mas justo para un hada como tu, rodeada de tus hermanas las flores y la belleza de lo natural.",

    ];

    const mostrarModal = (mensaje) => {
        modalMessage.textContent = mensaje;
        customModal.style.display = 'flex';
    };

    const cerrarModal = () => {
        customModal.style.display = 'none';
        numeroInput.value = '';
        numeroInput.focus();
    };


    const manejarAccion = () => {
        const numero = parseInt(numeroInput.value);

        if (numero >= 0 && numero < 11) {
            const fraseAleatoria = frasesCute[Math.floor(Math.random() * frasesCute.length)];
            mostrarModal(fraseAleatoria);
        } else {
            alert("Por favor, ingresa un número entre 0 y 10.");
            numeroInput.value = '';
            numeroInput.focus();
        }
    };


    enviarBtn.addEventListener('click', manejarAccion);

    numeroInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            manejarAccion();
        }
    });

    modalOkBtn.addEventListener('click', () => {
        cerrarModal();
        
        setTimeout(() => {
            alert("Bien! Si quieres otro mensajito, ingresa un número. Si quieres cerrar esta ventana, dale a la X");
        }, 100);
    });

    closeBtn.addEventListener('click', () => {
        cerrarModal();
    });

    window.addEventListener('click', (event) => {
        if (event.target === customModal) {
            cerrarModal();
        }
    });
});