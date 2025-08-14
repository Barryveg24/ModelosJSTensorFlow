
 
    const imagen = document.getElementById('vistaPrevia');
    const resultadoDiv = document.getElementById('resultado');
    const entradaArchivo = document.getElementById('entradaArchivo');

    let modelo;


    async function cargarModelo() {
      modelo = await mobilenet.load();
    }

    cargarModelo();

    entradaArchivo.addEventListener('change', async (e) => {
      const archivo = e.target.files[0];
      if (!archivo) return;

      imagen.src = URL.createObjectURL(archivo);

      imagen.onload = async () => {
       
        const predicciones = await modelo.classify(imagen);

      
        resultadoDiv.innerHTML = '';

    
        const titulo = document.createElement('h3');
        titulo.textContent = 'Resultados:';
        resultadoDiv.appendChild(titulo);

  
        for (let i = 0; i < predicciones.length; i++) {
          const p = document.createElement('p');
          p.textContent = `${predicciones[i].className} - ${(predicciones[i].probability * 100).toFixed(2)}%`;
          resultadoDiv.appendChild(p);
        }
      };
    });
