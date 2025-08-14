  const textoEntrada = document.getElementById('textoEntrada');
  const btnAnalizar = document.getElementById('btnAnalizar');
  const resultadoDiv = document.getElementById('resultado');

  let modelo;

  async function cargarModelo() {
   
    modelo = await toxicity.load(0.85);

  }

  cargarModelo();


  btnAnalizar.addEventListener('click', async () => {
    const texto = textoEntrada.value.trim();
    if (!texto) return;

    resultadoDiv.innerHTML = 'Analizando...';

    const predicciones = await modelo.classify([texto]);

   for (let i = 0; i < predicciones.length; i++) {
        const prediccion = predicciones[i];
        const etiqueta = document.createElement('p');
        const esToxico = prediccion.results[0].match ? 'Sí' : 'No';
        etiqueta.textContent = `${prediccion.label}: ${esToxico} (probabilidad: ${(prediccion.results[0].probabilities[1] * 100).toFixed(2)}%)`;
        resultadoDiv.appendChild(etiqueta);
    }
  });