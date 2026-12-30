import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'

export default defineNuxtPlugin((nuxtApp) => {
  const trigger = useScriptTriggerConsent()
  const analytics = !import.meta.dev
    ? useScriptGoogleAnalytics({
        id: 'G-95QVK9NL9S',
        scriptOptions: { trigger },
        defaultConsent: {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        },
        // The trigger only releases the script after the visitor opts in.
        onBeforeGtagStart: gtag => gtag('consent', 'update', { analytics_storage: 'granted' }),
      })
    : undefined

  const syncConsent = () => {
    if (CookieConsent.acceptedCategory('analytics')) {
      trigger.accept()
    }
    else if (trigger.consented.value) {
      trigger.revoke()
      analytics?.consent?.update({ analytics_storage: 'denied' })
    }
  }

  nuxtApp.hook('app:mounted', () => CookieConsent.run({
    onConsent: syncConsent,
    onChange: syncConsent,
    guiOptions: {
      consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        autoClear: {
          cookies: [{ name: /^_ga($|_)/ }],
          // A loaded tag cannot be unloaded by revoking its trigger alone.
          reloadPage: true,
        },
      },
    },
    language: {
      default: 'en',
      translations: {
        en: {
          consentModal: {
            title: 'Allow analytics cookies?',
            description: 'I use Google Analytics to see which pages people visit. You can use the whole site without analytics.',
            acceptAllBtn: 'Allow analytics',
            acceptNecessaryBtn: 'Decline analytics',
            showPreferencesBtn: 'Cookie settings',
          },
          preferencesModal: {
            title: 'Cookie settings',
            closeIconLabel: 'Close',
            savePreferencesBtn: 'Save choices',
            sections: [
              {
                title: 'Necessary',
                description: 'This cookie remembers your choices so you don’t have to answer on every visit.',
                linkedCategory: 'necessary',
              },
              {
                title: 'Google Analytics',
                description: 'Google uses cookies to count visits and measure how people navigate this site. Turning this off clears the analytics cookies and reloads the page.',
                linkedCategory: 'analytics',
              },
            ],
          },
        },
      },
    },
  }))
})
