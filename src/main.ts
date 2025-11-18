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
      loadRemoteStyles('https://firstepscol.com/mf-chat/styles-46FMNHZE.css'),
      loadRemoteStyles('https://firstepscol.com/mf-freelancer/styles-3AQVEXPK.css'),
      loadRemoteStyles('https://firstepscol.com/mf-employer/styles-LJKD5NJZ.css'),
      loadRemoteStyles('https://firstepscol.com/mf-authentication/styles-VYHRDZ46.css'),
      loadRemoteStyles('https://firstepscol.com/mf-projects/styles-4LB6QC7T.css'),
    ]);

    // 3. Bootstrap de la app
    await import('./bootstrap');
  } catch (err) {
    console.error('Error al inicializar la app:', err);
  }
})();
