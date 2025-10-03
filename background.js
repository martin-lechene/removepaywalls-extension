// Service Worker pour l'extension RemovePaywalls
let settings = {
  mode: 'auto',
  language: 'en'
};

// Charger les paramètres au démarrage
chrome.runtime.onStartup.addListener(loadSettings);
chrome.runtime.onInstalled.addListener(loadSettings);

async function loadSettings() {
  try {
    const result = await chrome.storage.sync.get(['mode', 'language']);
    settings.mode = result.mode || 'auto';
    settings.language = result.language || 'en';
    
    // Créer le menu contextuel
    createContextMenu();
  } catch (error) {
    console.error('Erreur lors du chargement des paramètres:', error);
  }
}

// Fonction pour détecter si c'est un site supporté par RemovePaywalls
function isSupportedSite(url) {
  if (!url) return false;
  
  // Éviter la boucle infinie : ne pas traiter removepaywalls.com comme un site supporté
  if (url.includes('removepaywalls.com')) {
    return false;
  }
  
  // Utiliser la fonction isSupportedDomain du fichier supported-domains.js
  if (typeof isSupportedDomain === 'function') {
    return isSupportedDomain(url);
  }
  
  return false;
}

// Créer le menu contextuel
function createContextMenu() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: 'removepaywalls-redirect',
      title: chrome.i18n.getMessage('menuTitle'),
      contexts: ['link', 'page']
    });
  });
}

// Gérer les clics sur le menu contextuel
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'removepaywalls-redirect') {
    redirectToRemovePaywalls(info.linkUrl || tab.url, tab.id);
  }
});

// Redirection vers RemovePaywalls
function redirectToRemovePaywalls(url, tabId) {
  if (url && isSupportedSite(url)) {
    const removePaywallsUrl = `https://removepaywalls.com/${url}`;
    chrome.tabs.update(tabId, { url: removePaywallsUrl });
  }
}

// Gérer les changements d'onglets pour la redirection automatique
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && settings.mode === 'auto') {
    if (tab.url && isSupportedSite(tab.url)) {
      // Redirection automatique pour tous les sites supportés
      redirectToRemovePaywalls(tab.url, tabId);
    }
  }
});

// Écouter les messages du content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'paywallDetected' && settings.mode === 'auto') {
    redirectToRemovePaywalls(message.url, sender.tab.id);
  }
});

// Écouter les changements de paramètres
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync') {
    if (changes.mode) {
      settings.mode = changes.mode.newValue;
    }
    if (changes.language) {
      settings.language = changes.language.newValue;
    }
  }
});
