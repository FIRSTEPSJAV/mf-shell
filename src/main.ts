import { initFederation } from '@angular-architects/native-federation';

function loadRemoteStyles(url: string) {
  return new Promise<void>((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    link.onload = () => resolve();
    link.onerror = () => reject(`Error cargando estilos: ${url}`);
    document.head.appendChild(link);
  });
}

(async () => {
  try {
    // 1. Inicializa la federación
    await initFederation('federation.manifest.json');
    

    // 2. Carga TODOS los estilos en paralelo
    await Promise.all([
      loadRemoteStyles('http://firstepscol.com/mf-chat/styles-46FMNHZE.css'),
      loadRemoteStyles('http://firstepscol.com/mf-freelancer/styles-MTGYNCOP.css'),
      loadRemoteStyles('http://firstepscol.com/mf-employer/styles-KT44ZYCH.css'),
      loadRemoteStyles('http://firstepscol.com/mf-authentication/styles-VYHRDZ46.css'),
      loadRemoteStyles('http://firstepscol.com/mf-projects/styles-4LB6QC7T.css'),
    ]);

    // 3. Bootstrap de la app
    await import('./bootstrap');
  } catch (err) {
    console.error('Error al inicializar la app:', err);
  }
})();
