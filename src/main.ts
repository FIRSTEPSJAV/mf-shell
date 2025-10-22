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
      loadRemoteStyles('http://192.168.0.135/mf-chat/styles-46FMNHZE.css'),
      loadRemoteStyles('http://192.168.0.135/mf-freelancer/styles-ZF6UB5RD.css'),
      loadRemoteStyles('http://192.168.0.135/mf-employer/styles-HLTXZUG2.css'),
      loadRemoteStyles('http://192.168.0.135/mf-authentication/styles-HONIYTLA.css'),
      loadRemoteStyles('http://192.168.0.135/mf-projects/styles-CIGZZGUI.css'),
    ]);

    // 3. Bootstrap de la app
    await import('./bootstrap');
  } catch (err) {
    console.error('Error al inicializar la app:', err);
  }
})();
