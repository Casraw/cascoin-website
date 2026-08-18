/**
 * Cookie Consent Configuration for Cascoin Website
 * Uses vanilla-cookieconsent for DSGVO-compliant cookie management
 * Supports multiple languages via i18n
 * 
 * Requirements: 5.1, 5.2, 5.3, 5.4, 8.3
 */

import type { CookieConsentConfig } from 'vanilla-cookieconsent';
import type { Locale } from '../i18n/types';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

/**
 * Load Google Analytics only when user consents
 * Tag: G-RE28BPQ30J
 */
function loadGoogleAnalytics(): void {
  // Prevent double loading
  if (document.querySelector('script[src*="googletagmanager"]')) {
    return;
  }

  // Initialize dataLayer and gtag BEFORE loading the script (exactly like Google's snippet)
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  
  // Queue the initial gtag calls
  gtag('js', new Date());
  gtag('config', 'G-RE28BPQ30J', {
    anonymize_ip: true, // DSGVO: IP anonymization
  });

  // Now load the GA script
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-RE28BPQ30J';
  document.head.appendChild(script);
}

/**
 * Get localized privacy policy path based on locale
 */
function getPrivacyPath(locale: Locale): string {
  return locale === 'en' ? '/datenschutz' : `/${locale}/datenschutz`;
}

/**
 * Get localized impressum path based on locale
 */
function getImpressumPath(locale: Locale): string {
  return locale === 'en' ? '/impressum' : `/${locale}/impressum`;
}

/**
 * Cookie consent translations for all supported languages
 */
interface CookieTranslations {
  consentModal: {
    title: string;
    description: string;
    acceptAllBtn: string;
    acceptNecessaryBtn: string;
    showPreferencesBtn: string;
    footer: string;
  };
  preferencesModal: {
    title: string;
    acceptAllBtn: string;
    acceptNecessaryBtn: string;
    savePreferencesBtn: string;
    closeIconLabel: string;
    sections: Array<{
      title: string;
      description: string;
      linkedCategory?: string;
    }>;
  };
}

/**
 * Get cookie consent translations for a specific locale
 */
export function getCookieTranslations(locale: Locale): CookieTranslations {
  const privacyPath = getPrivacyPath(locale);
  const impressumPath = getImpressumPath(locale);

  const translations: Record<Locale, CookieTranslations> = {
    en: {
      consentModal: {
        title: '🐱 Cookie Settings',
        description: `We use cookies to improve your experience on our website. Some cookies are necessary for basic functions, while others help us analyze and improve the website. <a href="${privacyPath}" class="cc-link">Learn more</a>`,
        acceptAllBtn: 'Accept All',
        acceptNecessaryBtn: 'Only Necessary',
        showPreferencesBtn: 'Settings',
        footer: `<a href="${privacyPath}" class="cc-link">Privacy Policy</a> | <a href="${impressumPath}" class="cc-link">Legal Notice</a>`,
      },
      preferencesModal: {
        title: 'Cookie Settings',
        acceptAllBtn: 'Accept All',
        acceptNecessaryBtn: 'Only Necessary',
        savePreferencesBtn: 'Save Preferences',
        closeIconLabel: 'Close',
        sections: [
          {
            title: 'Cookie Usage',
            description: 'We use cookies to ensure basic website functions and to improve your browsing experience. You can choose to enable or disable each category.',
          },
          {
            title: 'Necessary Cookies',
            description: 'These cookies are required for basic website functions and cannot be disabled. They do not store any personally identifiable information.',
            linkedCategory: 'necessary',
          },
          {
            title: 'Analytics Cookies',
            description: 'These cookies help us understand how visitors interact with the website. All data is collected anonymously. We use Google Analytics with IP anonymization.',
            linkedCategory: 'analytics',
          },
          {
            title: 'More Information',
            description: `If you have questions about our cookie policy, you can contact us via the contact details in the <a href="${impressumPath}" class="cc-link">Legal Notice</a>.`,
          },
        ],
      },
    },
    de: {
      consentModal: {
        title: '🐱 Cookie-Einstellungen',
        description: `Wir verwenden Cookies, um Ihre Erfahrung auf unserer Website zu verbessern. Einige Cookies sind notwendig für die Grundfunktionen, während andere uns helfen, die Website zu analysieren und zu verbessern. <a href="${privacyPath}" class="cc-link">Mehr erfahren</a>`,
        acceptAllBtn: 'Alle akzeptieren',
        acceptNecessaryBtn: 'Nur notwendige',
        showPreferencesBtn: 'Einstellungen',
        footer: `<a href="${privacyPath}" class="cc-link">Datenschutz</a> | <a href="${impressumPath}" class="cc-link">Impressum</a>`,
      },
      preferencesModal: {
        title: 'Cookie-Einstellungen',
        acceptAllBtn: 'Alle akzeptieren',
        acceptNecessaryBtn: 'Nur notwendige',
        savePreferencesBtn: 'Einstellungen speichern',
        closeIconLabel: 'Schließen',
        sections: [
          {
            title: 'Cookie-Nutzung',
            description: 'Wir verwenden Cookies, um die Grundfunktionen der Website zu gewährleisten und Ihr Surferlebnis zu verbessern. Sie können für jede Kategorie wählen, ob Sie diese aktivieren oder deaktivieren möchten.',
          },
          {
            title: 'Notwendige Cookies',
            description: 'Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden. Sie speichern keine persönlich identifizierbaren Informationen.',
            linkedCategory: 'necessary',
          },
          {
            title: 'Analyse Cookies',
            description: 'Diese Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren. Alle Daten werden anonymisiert erfasst. Wir verwenden Google Analytics mit IP-Anonymisierung.',
            linkedCategory: 'analytics',
          },
          {
            title: 'Weitere Informationen',
            description: `Bei Fragen zu unserer Cookie-Richtlinie können Sie uns über die im <a href="${impressumPath}" class="cc-link">Impressum</a> angegebenen Kontaktdaten erreichen.`,
          },
        ],
      },
    },
    es: {
      consentModal: {
        title: '🐱 Configuración de Cookies',
        description: `Usamos cookies para mejorar tu experiencia en nuestro sitio web. Algunas cookies son necesarias para las funciones básicas, mientras que otras nos ayudan a analizar y mejorar el sitio web. <a href="${privacyPath}" class="cc-link">Más información</a>`,
        acceptAllBtn: 'Aceptar Todas',
        acceptNecessaryBtn: 'Solo Necesarias',
        showPreferencesBtn: 'Configuración',
        footer: `<a href="${privacyPath}" class="cc-link">Política de Privacidad</a> | <a href="${impressumPath}" class="cc-link">Aviso Legal</a>`,
      },
      preferencesModal: {
        title: 'Configuración de Cookies',
        acceptAllBtn: 'Aceptar Todas',
        acceptNecessaryBtn: 'Solo Necesarias',
        savePreferencesBtn: 'Guardar Preferencias',
        closeIconLabel: 'Cerrar',
        sections: [
          {
            title: 'Uso de Cookies',
            description: 'Usamos cookies para garantizar las funciones básicas del sitio web y mejorar tu experiencia de navegación. Puedes elegir habilitar o deshabilitar cada categoría.',
          },
          {
            title: 'Cookies Necesarias',
            description: 'Estas cookies son necesarias para las funciones básicas del sitio web y no se pueden desactivar. No almacenan información de identificación personal.',
            linkedCategory: 'necessary',
          },
          {
            title: 'Cookies de Análisis',
            description: 'Estas cookies nos ayudan a entender cómo los visitantes interactúan con el sitio web. Todos los datos se recopilan de forma anónima. Usamos Google Analytics con anonimización de IP.',
            linkedCategory: 'analytics',
          },
          {
            title: 'Más Información',
            description: `Si tienes preguntas sobre nuestra política de cookies, puedes contactarnos a través de los datos de contacto en el <a href="${impressumPath}" class="cc-link">Aviso Legal</a>.`,
          },
        ],
      },
    },
    fr: {
      consentModal: {
        title: '🐱 Paramètres des Cookies',
        description: `Nous utilisons des cookies pour améliorer votre expérience sur notre site web. Certains cookies sont nécessaires aux fonctions de base, tandis que d'autres nous aident à analyser et améliorer le site. <a href="${privacyPath}" class="cc-link">En savoir plus</a>`,
        acceptAllBtn: 'Accepter Tout',
        acceptNecessaryBtn: 'Seulement Nécessaires',
        showPreferencesBtn: 'Paramètres',
        footer: `<a href="${privacyPath}" class="cc-link">Politique de Confidentialité</a> | <a href="${impressumPath}" class="cc-link">Mentions Légales</a>`,
      },
      preferencesModal: {
        title: 'Paramètres des Cookies',
        acceptAllBtn: 'Accepter Tout',
        acceptNecessaryBtn: 'Seulement Nécessaires',
        savePreferencesBtn: 'Enregistrer les Préférences',
        closeIconLabel: 'Fermer',
        sections: [
          {
            title: 'Utilisation des Cookies',
            description: 'Nous utilisons des cookies pour assurer les fonctions de base du site web et améliorer votre expérience de navigation. Vous pouvez choisir d\'activer ou de désactiver chaque catégorie.',
          },
          {
            title: 'Cookies Nécessaires',
            description: 'Ces cookies sont nécessaires aux fonctions de base du site web et ne peuvent pas être désactivés. Ils ne stockent aucune information personnellement identifiable.',
            linkedCategory: 'necessary',
          },
          {
            title: 'Cookies d\'Analyse',
            description: 'Ces cookies nous aident à comprendre comment les visiteurs interagissent avec le site web. Toutes les données sont collectées de manière anonyme. Nous utilisons Google Analytics avec anonymisation IP.',
            linkedCategory: 'analytics',
          },
          {
            title: 'Plus d\'Informations',
            description: `Si vous avez des questions sur notre politique de cookies, vous pouvez nous contacter via les coordonnées dans les <a href="${impressumPath}" class="cc-link">Mentions Légales</a>.`,
          },
        ],
      },
    },
    zh: {
      consentModal: {
        title: '🐱 Cookie设置',
        description: `我们使用Cookie来改善您在网站上的体验。一些Cookie是基本功能所必需的，而其他Cookie帮助我们分析和改进网站。<a href="${privacyPath}" class="cc-link">了解更多</a>`,
        acceptAllBtn: '全部接受',
        acceptNecessaryBtn: '仅必要',
        showPreferencesBtn: '设置',
        footer: `<a href="${privacyPath}" class="cc-link">隐私政策</a> | <a href="${impressumPath}" class="cc-link">法律声明</a>`,
      },
      preferencesModal: {
        title: 'Cookie设置',
        acceptAllBtn: '全部接受',
        acceptNecessaryBtn: '仅必要',
        savePreferencesBtn: '保存设置',
        closeIconLabel: '关闭',
        sections: [
          {
            title: 'Cookie使用',
            description: '我们使用Cookie来确保网站的基本功能并改善您的浏览体验。您可以选择启用或禁用每个类别。',
          },
          {
            title: '必要Cookie',
            description: '这些Cookie是网站基本功能所必需的，无法禁用。它们不存储任何个人身份信息。',
            linkedCategory: 'necessary',
          },
          {
            title: '分析Cookie',
            description: '这些Cookie帮助我们了解访问者如何与网站互动。所有数据都是匿名收集的。我们使用带有IP匿名化的Google Analytics。',
            linkedCategory: 'analytics',
          },
          {
            title: '更多信息',
            description: `如果您对我们的Cookie政策有疑问，可以通过<a href="${impressumPath}" class="cc-link">法律声明</a>中的联系方式与我们联系。`,
          },
        ],
      },
    },
    ja: {
      consentModal: {
        title: '🐱 Cookie設定',
        description: `ウェブサイトでの体験を向上させるためにCookieを使用しています。一部のCookieは基本機能に必要であり、他のCookieはウェブサイトの分析と改善に役立ちます。<a href="${privacyPath}" class="cc-link">詳細を見る</a>`,
        acceptAllBtn: 'すべて受け入れる',
        acceptNecessaryBtn: '必要なもののみ',
        showPreferencesBtn: '設定',
        footer: `<a href="${privacyPath}" class="cc-link">プライバシーポリシー</a> | <a href="${impressumPath}" class="cc-link">法的通知</a>`,
      },
      preferencesModal: {
        title: 'Cookie設定',
        acceptAllBtn: 'すべて受け入れる',
        acceptNecessaryBtn: '必要なもののみ',
        savePreferencesBtn: '設定を保存',
        closeIconLabel: '閉じる',
        sections: [
          {
            title: 'Cookieの使用',
            description: 'ウェブサイトの基本機能を確保し、ブラウジング体験を向上させるためにCookieを使用しています。各カテゴリを有効または無効にすることができます。',
          },
          {
            title: '必要なCookie',
            description: 'これらのCookieはウェブサイトの基本機能に必要であり、無効にすることはできません。個人を特定できる情報は保存されません。',
            linkedCategory: 'necessary',
          },
          {
            title: '分析Cookie',
            description: 'これらのCookieは、訪問者がウェブサイトとどのように対話するかを理解するのに役立ちます。すべてのデータは匿名で収集されます。IP匿名化を使用したGoogle Analyticsを使用しています。',
            linkedCategory: 'analytics',
          },
          {
            title: '詳細情報',
            description: `Cookieポリシーについてご質問がある場合は、<a href="${impressumPath}" class="cc-link">法的通知</a>に記載されている連絡先からお問い合わせください。`,
          },
        ],
      },
    },
    ko: {
      consentModal: {
        title: '🐱 쿠키 설정',
        description: `웹사이트에서의 경험을 개선하기 위해 쿠키를 사용합니다. 일부 쿠키는 기본 기능에 필요하며, 다른 쿠키는 웹사이트를 분석하고 개선하는 데 도움이 됩니다. <a href="${privacyPath}" class="cc-link">자세히 알아보기</a>`,
        acceptAllBtn: '모두 수락',
        acceptNecessaryBtn: '필수만',
        showPreferencesBtn: '설정',
        footer: `<a href="${privacyPath}" class="cc-link">개인정보 보호정책</a> | <a href="${impressumPath}" class="cc-link">법적 고지</a>`,
      },
      preferencesModal: {
        title: '쿠키 설정',
        acceptAllBtn: '모두 수락',
        acceptNecessaryBtn: '필수만',
        savePreferencesBtn: '설정 저장',
        closeIconLabel: '닫기',
        sections: [
          {
            title: '쿠키 사용',
            description: '웹사이트의 기본 기능을 보장하고 브라우징 경험을 개선하기 위해 쿠키를 사용합니다. 각 카테고리를 활성화하거나 비활성화할 수 있습니다.',
          },
          {
            title: '필수 쿠키',
            description: '이 쿠키는 웹사이트의 기본 기능에 필요하며 비활성화할 수 없습니다. 개인 식별 정보를 저장하지 않습니다.',
            linkedCategory: 'necessary',
          },
          {
            title: '분석 쿠키',
            description: '이 쿠키는 방문자가 웹사이트와 어떻게 상호작용하는지 이해하는 데 도움이 됩니다. 모든 데이터는 익명으로 수집됩니다. IP 익명화가 적용된 Google Analytics를 사용합니다.',
            linkedCategory: 'analytics',
          },
          {
            title: '추가 정보',
            description: `쿠키 정책에 대한 질문이 있으시면 <a href="${impressumPath}" class="cc-link">법적 고지</a>에 있는 연락처로 문의해 주세요.`,
          },
        ],
      },
    },
    pt: {
      consentModal: {
        title: '🐱 Configurações de Cookies',
        description: `Usamos cookies para melhorar sua experiência em nosso site. Alguns cookies são necessários para funções básicas, enquanto outros nos ajudam a analisar e melhorar o site. <a href="${privacyPath}" class="cc-link">Saiba mais</a>`,
        acceptAllBtn: 'Aceitar Todos',
        acceptNecessaryBtn: 'Apenas Necessários',
        showPreferencesBtn: 'Configurações',
        footer: `<a href="${privacyPath}" class="cc-link">Política de Privacidade</a> | <a href="${impressumPath}" class="cc-link">Aviso Legal</a>`,
      },
      preferencesModal: {
        title: 'Configurações de Cookies',
        acceptAllBtn: 'Aceitar Todos',
        acceptNecessaryBtn: 'Apenas Necessários',
        savePreferencesBtn: 'Salvar Preferências',
        closeIconLabel: 'Fechar',
        sections: [
          {
            title: 'Uso de Cookies',
            description: 'Usamos cookies para garantir as funções básicas do site e melhorar sua experiência de navegação. Você pode escolher habilitar ou desabilitar cada categoria.',
          },
          {
            title: 'Cookies Necessários',
            description: 'Estes cookies são necessários para as funções básicas do site e não podem ser desativados. Eles não armazenam informações de identificação pessoal.',
            linkedCategory: 'necessary',
          },
          {
            title: 'Cookies de Análise',
            description: 'Estes cookies nos ajudam a entender como os visitantes interagem com o site. Todos os dados são coletados anonimamente. Usamos Google Analytics com anonimização de IP.',
            linkedCategory: 'analytics',
          },
          {
            title: 'Mais Informações',
            description: `Se você tiver dúvidas sobre nossa política de cookies, pode entrar em contato conosco através dos dados de contato no <a href="${impressumPath}" class="cc-link">Aviso Legal</a>.`,
          },
        ],
      },
    },
  };

  return translations[locale] || translations.en;
}

/**
 * Create Cookie Consent Configuration for a specific locale
 */
export function createCookieConsentConfig(locale: Locale): CookieConsentConfig {
  const translations = getCookieTranslations(locale);

  return {
    guiOptions: {
      consentModal: {
        layout: 'box',
        position: 'bottom left',
        equalWeightButtons: true,
        flipButtons: false,
      },
      preferencesModal: {
        layout: 'box',
        position: 'right',
        equalWeightButtons: true,
        flipButtons: false,
      },
    },

    categories: {
      necessary: {
        enabled: true,
        readOnly: true, // Cannot be disabled
      },
      analytics: {
        enabled: false, // Disabled by default (DSGVO)
        autoClear: {
          cookies: [
            { name: /^_ga/ },
            { name: '_gid' },
            { name: '_gat' },
          ],
        },
      },
    },

    language: {
      default: locale,
      translations: {
        [locale]: translations,
      },
    },

    onFirstConsent: ({ cookie }) => {
      if (cookie.categories.includes('analytics')) {
        loadGoogleAnalytics();
      }
    },

    onConsent: ({ cookie }) => {
      if (cookie.categories.includes('analytics')) {
        loadGoogleAnalytics();
      }
    },

    onChange: ({ cookie, changedCategories }) => {
      if (changedCategories.includes('analytics')) {
        if (cookie.categories.includes('analytics')) {
          loadGoogleAnalytics();
        } else {
          // User revoked analytics consent - reload to clear GA
          window.location.reload();
        }
      }
    },
  };
}

/**
 * Legacy export for backward compatibility
 * Uses German as default (original behavior)
 */
export const cookieConsentConfig = createCookieConsentConfig('de');
