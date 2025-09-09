import { initFederation } from '@angular-architects/native-federation';

function loadRemoteStyles(url: string) {
  return new Promise<void>((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    link.onload = () => resolve();
    link.onerror = () => reject();
    document.head.appendChild(link);
  });
}

(async () => {
  try {
    // 1. Inicializa la federación
    await initFederation('federation.manifest.json');

    // 2. Carga los estilos remotos ANTES del bootstrap
    await loadRemoteStyles('http://localhost:4204/styles.css');
    await loadRemoteStyles('http://localhost:4202/styles.css');
  

    // 3. Bootstrap de la app
    await import('./bootstrap');
  } catch (err) {
    console.error('Error al inicializar la app:', err);
  }
})();
