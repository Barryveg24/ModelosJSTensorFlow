  const estadoDiv = document.getElementById('estado');
  const resultadoDiv = document.getElementById('resultado');
  const contenedorMenu = document.getElementById('contenedorMenu');
  const btnIniciar = document.getElementById('btnIniciar');



  
  let reconocedor;
  let indiceActual = 0;
  const totalSecciones = 4;

 
  async function inicializarReconocedor() {
    reconocedor = speechCommands.create('BROWSER_FFT');
    await reconocedor.ensureModelLoaded();
    console.log(reconocedor.wordLabels());
  }


  
  function moverMenu(direccion) {
    if (direccion === 'derecha' && indiceActual < totalSecciones - 1) {
      indiceActual++;
    } else if (direccion === 'izquierda' && indiceActual > 0) {
      indiceActual--;
    }
    contenedorMenu.style.transform = `translateX(-${indiceActual * 100}vw)`;
  }


  async function iniciarEscucha() {
    estadoDiv.textContent = '🎤 Escuchando...';

    reconocedor.listen(resultado => {
      const puntuaciones = resultado.scores;
      const etiquetas = reconocedor.wordLabels();
      let indiceMax = puntuaciones.indexOf(Math.max(...puntuaciones));
      let palabraDetectada = etiquetas[indiceMax];

      resultadoDiv.textContent = `Comando detectado: ${palabraDetectada}`;

      if (palabraDetectada === 'right') {
        moverMenu('derecha');
      } else if (palabraDetectada === 'left') {
        moverMenu('izquierda');
      }
    }, { includeSpectrogram: true, probabilityThreshold: 0.75 });
  }

  
  btnIniciar.addEventListener('click', () => {
    iniciarEscucha();
  });

  inicializarReconocedor();