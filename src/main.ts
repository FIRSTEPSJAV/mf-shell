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
      loadRemoteStyles('http://localhost:4204/mf_chat/styles-46FMNHZE.css'),
      loadRemoteStyles('http://localhost:4205/mf_freelancer/styles-ZF6UB5RD.css'),
      loadRemoteStyles('http://localhost:4203/mf_employer/styles-HLTXZUG2.css'),
      loadRemoteStyles('http://localhost:4201/mf-authentication/styles-VYHRDZ46.css'),
      loadRemoteStyles('http://localhost:4202/mf_projects/styles-CIGZZGUI.css'),
    ]);

    // 3. Bootstrap de la app
    await import('./bootstrap');
  } catch (err) {
    console.error('Error al inicializar la app:', err);
  }
})();
