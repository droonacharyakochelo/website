/**
 * Main TypeScript for Droona Website
 * Handles theme toggle, cookie consent, particles background, and hash-based routing
 * Using Alpine.js for reactivity
 */

// Declare particlesJS and pJSDom from external library (loaded via CDN)
declare const particlesJS: any;
declare const pJSDom: any;

// Constants for localStorage keys
const COOKIE_CONSENT_KEY = 'droonacharya-cookie-consent';
const THEME_KEY = 'minia-theme';

/**
 * Initialize particles.js for dots background effect
 */
function initParticlesBackground(): void {
    if (typeof particlesJS === 'undefined') {
        console.warn('Particles.js not loaded');
        return;
    }

    particlesJS('dots-background', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#5156be'
            },
            shape: {
                type: 'circle',
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: 0.5,
                random: false,
                anim: {
                    enable: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#5156be',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });

    // Update particles color based on theme
    updateParticlesTheme();
}

/**
 * Update particles color based on current theme
 */
function updateParticlesTheme(): void {
    const theme = document.body.getAttribute('data-bs-theme') || 'light';
    const particlesColor = theme === 'dark' ? '#ffffff' : '#5156be';
    
    if (typeof pJSDom !== 'undefined' && pJSDom.length > 0) {
        const pJS = pJSDom[0].pJS;
        if (pJS && pJS.particles) {
            pJS.particles.color.value = particlesColor;
            pJS.particles.line_linked.color = particlesColor;
            pJS.fn.particlesRefresh();
        }
    }
}

/**
 * Alpine.js App Data and Methods
 */
function appData() {
    return {
        // Current page based on hash
        currentPage: 'home' as string,
        
        // Theme state
        theme: 'light' as string,
        
        // Cookie consent state
        showCookie: false as boolean,
        cookieConsent: null as string | null,
        
        // PGP Key (loaded from partial)
        pgpKey: 
`-----BEGIN PGP PUBLIC KEY BLOCK-----

xjMEaTgN1RYJKwYBBAHaRw8BAQdAyuYFMp5vPAVss18JUB/vslfpYT3TadMT
+KVktGGHHZfNR2Ryb29uYWNoYXJ5YWtvY2hlbG9AcHJvdG9ubWFpbC5jb20g
PGRyb29uYWNoYXJ5YWtvY2hlbG9AcHJvdG9ubWFpbC5jb20+wsARBBMWCgCD
BYJpOA3VAwsJBwkQLZVXOYxrd+FFFAAAAAAAHAAgc2FsdEBub3RhdGlvbnMu
b3BlbnBncGpzLm9yZ1ISppu5GXz/UXMRGd9SNtqvHRLiHTPms4qPpdCEXosp
AxUKCAQWAAIBAhkBApsDAh4BFiEE3LsM3ftopHiUcdK/LZVXOYxrd+EAANWp
AQCsc3A5jQFBAKF4RqYvpH20yjAKzTCZXn3FBGyKUvBA5wD9G7uGQ8W2UPnD
/DlEyb2lIEiFLnROFbeWKjOlvYtTPgbOOARpOA3VEgorBgEEAZdVAQUBAQdA
4v5jPCe4Qf7EqvtgsDjSTZQ6GHDDWt7GMJhjFBmdUnQDAQgHwr4EGBYKAHAF
gmk4DdUJEC2VVzmMa3fhRRQAAAAAABwAIHNhbHRAbm90YXRpb25zLm9wZW5w
Z3Bqcy5vcmc88tTObSHEO+CLUi/fJHTaOuWUEdLsyzPWcwcKMNmfYwKbDBYh
BNy7DN37aKR4lHHSvy2VVzmMa3fhAACY9gD9GA3GXrY3ugyNyC20DdkK2uzb
Rp7KI6d6qU3Kg35VRTMBALS3wOJ+NB/NzwmDlQA2epqIF+YveuPyYC4mtPcU
FPAC
=Xbfg
-----END PGP PUBLIC KEY BLOCK-----
`,
        
        /**
         * Initialize the app
         */
        init() {
            // Load saved theme
            this.loadTheme();
            
            // Handle hash-based routing
            this.handleHashChange();
            window.addEventListener('hashchange', () => this.handleHashChange());
            
            // Initialize cookie consent
            this.initCookieConsent();
            
            // Initialize particles background after Alpine.js is ready
            setTimeout(() => {
                initParticlesBackground();
            }, 100);
            
            // Set copyright year
            this.setCopyrightYear();
        },
        
        /**
         * Load and apply saved theme from localStorage
         */
        loadTheme() {
            const savedTheme = localStorage.getItem(THEME_KEY);
            if (savedTheme) {
                this.theme = savedTheme;
            }
            this.applyTheme();
        },
        
        /**
         * Apply theme to body
         */
        applyTheme() {
            document.body.setAttribute('data-bs-theme', this.theme);
            document.body.setAttribute('data-topbar', this.theme);
            document.body.setAttribute('data-sidebar', this.theme);
        },
        
        /**
         * Toggle between light and dark theme
         */
        toggleTheme() {
            this.theme = this.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem(THEME_KEY, this.theme);
            this.applyTheme();
            updateParticlesTheme();
        },
        
        /**
         * Handle hash change for routing
         */
        handleHashChange() {
            const hash = window.location.hash.replace('#', '') || 'home';
            this.currentPage = hash;
            this.updateTitle();
            
            // Scroll to top on page change
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        
        /**
         * Navigate to a page
         */
        navigate(page: string) {
            window.location.hash = page;
        },
        
        /**
         * Update document title based on current page
         */
        updateTitle() {
            const titles: Record<string, string> = {
                home: 'Droonacharya Ko Chelo',
                terms: 'Terms and Conditions - Droonacharya Ko Chelo',
                privacy: 'Privacy Policy - Droonacharya Ko Chelo'
            };
            document.title = titles[this.currentPage] || titles.home;
        },
        
        /**
         * Initialize cookie consent
         */
        initCookieConsent() {
            this.cookieConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
            
            if (!this.cookieConsent) {
                // Show cookie consent after a short delay
                setTimeout(() => {
                    this.showCookie = true;
                }, 1000);
            }
        },
        
        /**
         * Accept cookies
         */
        acceptCookies() {
            localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
            this.cookieConsent = 'accepted';
            this.showCookie = false;
        },
        
        /**
         * Deny cookies
         */
        denyCookies() {
            localStorage.setItem(COOKIE_CONSENT_KEY, 'denied');
            this.cookieConsent = 'denied';
            this.showCookie = false;
        },
        
        /**
         * Set copyright year in footer
         */
        setCopyrightYear() {
            const yearElement = document.getElementById('copyright-year');
            if (yearElement) {
                yearElement.textContent = new Date().getFullYear().toString();
            }
        }
    };
}

// Make appData available globally for Alpine.js
(window as any).appData = appData;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Alpine.js will auto-initialize via x-data
    });
} else {
    // DOM already ready
}
