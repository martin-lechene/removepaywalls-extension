// Content script pour détecter les sites avec paywalls et afficher une bannière
(function() {
  'use strict';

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

  // Fonction pour détecter la présence d'un paywall sur la page
  function detectPaywall() {
    // Sélecteurs communs pour les paywalls
    const paywallSelectors = [
      '[class*="paywall"]',
      '[class*="subscription"]',
      '[class*="premium"]',
      '[class*="member"]',
      '[class*="login"]',
      '[class*="signup"]',
      '[class*="subscribe"]',
      '[class*="blocked"]',
      '[class*="locked"]',
      '[id*="paywall"]',
      '[id*="subscription"]',
      '[id*="premium"]',
      '[id*="member"]',
      '[id*="login"]',
      '[id*="signup"]',
      '[id*="subscribe"]',
      '[id*="blocked"]',
      '[id*="locked"]'
    ];

    // Vérifier la présence d'éléments de paywall
    for (const selector of paywallSelectors) {
      const elements = document.querySelectorAll(selector);
      for (const element of elements) {
        const text = element.textContent.toLowerCase();
        if (text.includes('subscribe') || 
            text.includes('premium') || 
            text.includes('paywall') ||
            text.includes('subscription') ||
            text.includes('member') ||
            text.includes('login to read') ||
            text.includes('sign up to read')) {
          return true;
        }
      }
    }

    // Vérifier les messages de paywall communs
    const paywallMessages = [
      'subscribe to continue reading',
      'premium content',
      'member exclusive',
      'login required',
      'sign up to read',
      'subscription required',
      'paywall',
      'premium article',
      'member only',
      'login to read more'
    ];

    const bodyText = document.body.textContent.toLowerCase();
    for (const message of paywallMessages) {
      if (bodyText.includes(message)) {
        return true;
      }
    }

    return false;
  }

  // Fonction pour rediriger vers RemovePaywalls
  function redirectToRemovePaywalls() {
    const currentUrl = window.location.href;
    const removePaywallsUrl = `https://removepaywalls.com/${currentUrl}`;
    window.location.href = removePaywallsUrl;
  }

  // Fonction pour créer et afficher la bannière
  function createBanner() {
    // Vérifier si la bannière existe déjà
    if (document.getElementById('removepaywalls-banner')) {
      return;
    }

    // Créer l'élément bannière
    const banner = document.createElement('div');
    banner.id = 'removepaywalls-banner';
    banner.innerHTML = `
      <div class="removepaywalls-banner-content">
        <div class="removepaywalls-banner-text">
          <span class="removepaywalls-banner-icon">🔓</span>
          <span class="removepaywalls-banner-message">${chrome.i18n.getMessage('bannerMessage')}</span>
        </div>
        <button class="removepaywalls-banner-button" id="removepaywalls-banner-btn">
          ${chrome.i18n.getMessage('bannerButton')}
        </button>
        <button class="removepaywalls-banner-close" id="removepaywalls-banner-close">×</button>
      </div>
    `;

    // Ajouter les styles CSS
    const style = document.createElement('style');
    style.textContent = `
      #removepaywalls-banner {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 10000;
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        color: white;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        border-bottom: 2px solid #00d4aa;
        animation: slideDown 0.3s ease-out;
      }

      @keyframes slideDown {
        from {
          transform: translateY(-100%);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .removepaywalls-banner-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 16px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .removepaywalls-banner-text {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
      }

      .removepaywalls-banner-icon {
        font-size: 16px;
        animation: pulse 2s infinite;
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }

      .removepaywalls-banner-message {
        font-size: 14px;
        font-weight: 500;
      }

      .removepaywalls-banner-button {
        background: linear-gradient(135deg, #00d4aa 0%, #00a085 100%);
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        margin-right: 8px;
      }

      .removepaywalls-banner-button:hover {
        background: linear-gradient(135deg, #00a085 0%, #007a6b 100%);
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 212, 170, 0.3);
      }

      .removepaywalls-banner-button:active {
        transform: translateY(0);
      }

      .removepaywalls-banner-close {
        background: transparent;
        color: #ccc;
        border: none;
        font-size: 18px;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 4px;
        transition: all 0.2s ease;
        line-height: 1;
      }

      .removepaywalls-banner-close:hover {
        background: rgba(255, 255, 255, 0.1);
        color: white;
      }

      /* Responsive */
      @media (max-width: 768px) {
        .removepaywalls-banner-content {
          flex-direction: column;
          gap: 8px;
          padding: 12px 16px;
        }
        
        .removepaywalls-banner-text {
          justify-content: center;
        }
        
        .removepaywalls-banner-message {
          font-size: 13px;
        }
        
        .removepaywalls-banner-button {
          width: 100%;
          margin-right: 0;
        }
      }
    `;

    // Ajouter les styles et la bannière au document
    document.head.appendChild(style);
    document.body.appendChild(banner);

    // Ajouter les événements
    document.getElementById('removepaywalls-banner-btn').addEventListener('click', redirectToRemovePaywalls);
    document.getElementById('removepaywalls-banner-close').addEventListener('click', () => {
      banner.remove();
    });

    // Ajuster le padding du body pour éviter que la bannière cache le contenu
    document.body.style.paddingTop = '50px';
  }

  // Fonction pour masquer la bannière
  function hideBanner() {
    const banner = document.getElementById('removepaywalls-banner');
    if (banner) {
      banner.style.animation = 'slideUp 0.3s ease-out';
      setTimeout(() => {
        banner.remove();
        document.body.style.paddingTop = '0';
      }, 300);
    }
  }

  // Ajouter l'animation de sortie
  const hideStyle = document.createElement('style');
  hideStyle.textContent = `
    @keyframes slideUp {
      from {
        transform: translateY(0);
        opacity: 1;
      }
      to {
        transform: translateY(-100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(hideStyle);

  // Détecter si c'est un site supporté et afficher la bannière si paywall détecté
  if (isSupportedSite(window.location.href)) {
    // Attendre que le DOM soit chargé pour détecter les paywalls
    function checkAndShowBanner() {
      if (detectPaywall()) {
        createBanner();
        
        // Envoyer un message au background script pour redirection automatique
        chrome.runtime.sendMessage({
          action: 'paywallDetected',
          url: window.location.href
        });
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', checkAndShowBanner);
    } else {
      checkAndShowBanner();
    }
  }

  // Exposer les fonctions globalement pour le background script
  window.removePaywallsDetector = {
    isSupportedSite,
    detectPaywall,
    redirectToRemovePaywalls,
    createBanner,
    hideBanner
  };
})();
