const translations = {
    'en': {
        'nav-home': 'Home',
        'nav-students': 'Students',
        'nav-farmers': 'Farmers',
        'nav-jobseekers': 'Job Seekers',
        'nav-features': 'Features',
        'hero-title-empowering': 'Empowering',
        'hero-title-communities': 'Communities',
        'hero-title-together': 'Together',
        'hero-subtitle': 'Breaking barriers to access government schemes, opportunities, and essential information for Students, Farmers, and Job Seekers',
        'btn-get-started': 'Get Started',
        'btn-learn-more': 'Learn More',
        'stat-active-users': 'Active Users',
        'stat-schemes-listed': 'Schemes Listed',
        'stat-ai-support': 'AI Support',
        'mission-title': 'Our Mission',
        'mission-subtitle': 'Making scattered information easy to access for everyone',
        'dashboard-scholarships': 'Scholarships & Grants',
        'dashboard-crops': 'Crop Recommendations',
        'dashboard-jobs': 'Government Job Opportunities'
    },
    'hi': {
        'nav-home': 'होम',
        'nav-students': 'छात्र',
        'nav-farmers': 'किसान',
        'nav-jobseekers': 'नौकरी चाहने वाले',
        'nav-features': 'विशेषताएं',
        'hero-title-empowering': 'सशक्तिकरण',
        'hero-title-communities': 'समुदाय',
        'hero-title-together': 'एक साथ',
        'hero-subtitle': 'छात्रों, किसानों और नौकरी चाहने वालों के लिए सरकारी योजनाओं, अवसरों और आवश्यक जानकारी तक पहुँचने की बाधाओं को तोड़ना',
        'btn-get-started': 'शुरू करें',
        'btn-learn-more': 'अधिक जानें',
        'stat-active-users': 'सक्रिय उपयोगकर्ता',
        'stat-schemes-listed': 'सूचीबद्ध योजनाएं',
        'stat-ai-support': 'एआई सहायता',
        'mission-title': 'हमारा मिशन',
        'mission-subtitle': 'बिखरी हुई जानकारी को सभी के लिए सुलभ बनाना',
        'dashboard-scholarships': 'छात्रवृत्ति और अनुदान',
        'dashboard-crops': 'फसल अनुशंसाएं',
        'dashboard-jobs': 'सरकारी नौकरी के अवसर'
    },
    'te': {
        'nav-home': 'హోమ్',
        'nav-students': 'విద్యార్థులు',
        'nav-farmers': 'రైతులు',
        'nav-jobseekers': 'ఉద్యోగార్థులు',
        'nav-features': 'ఫీచర్లు',
        'hero-title-empowering': 'సాధికారత',
        'hero-title-communities': 'కమ్యూనిటీలు',
        'hero-title-together': 'కలిసి',
        'hero-subtitle': 'విద్యార్థులు, రైతులు మరియు ఉద్యోగార్థుల కోసం ప్రభుత్వ పథకాలు, అవకాశాలు మరియు అవసరమైన సమాచారాన్ని పొందేందుకు ఉన్న అడ్డంకులను తొలగించడం',
        'btn-get-started': 'ప్రారంభించండి',
        'btn-learn-more': 'మరింత తెలుసుకోండి',
        'stat-active-users': 'క్రియాశీల వినియోగదారులు',
        'stat-schemes-listed': 'జాబితా చేయబడిన పథకాలు',
        'stat-ai-support': 'AI మద్దతు',
        'mission-title': 'మా లక్ష్యం',
        'mission-subtitle': 'చెల్లాచెదురుగా ఉన్న సమాచారాన్ని ప్రతి ఒక్కరికీ సులభంగా అందుబాటులోకి తీసుకురావడం',
        'dashboard-scholarships': 'స్కాలర్‌షిప్‌లు & గ్రాంట్లు',
        'dashboard-crops': 'పంట సిఫార్సులు',
        'dashboard-jobs': 'ప్రభుత్వ ఉద్యోగ అవకాశాలు'
    }
};

function applyTranslations(lang) {
    if (!translations[lang]) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'email' || el.type === 'password')) {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // Update Button Text if present
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        let text = 'English';
        if (lang === 'hi') text = 'हिन्दी (Hindi)';
        if (lang === 'te') text = 'తెలుగు (Telugu)';
        langBtn.innerHTML = `<i class="fas fa-globe"></i> ${text} <i class="fas fa-chevron-down"></i>`;
    }

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Save preference
    localStorage.setItem('preferredLang', lang);
}


document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');

    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });
        document.addEventListener('click', () => langDropdown.classList.remove('show'));
    }

    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = option.getAttribute('data-lang');
            langOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            applyTranslations(lang);
        });
    });

    // Check for preference: 1. savedLang, 2. user profile language, 3. default 'en'
    let langToSet = localStorage.getItem('preferredLang');

    if (!langToSet) {
        const userData = JSON.parse(localStorage.getItem('saffronSpiritUser'));
        if (userData && userData.language) {
            const userLang = userData.language.toLowerCase();
            if (userLang === 'hindi') langToSet = 'hi';
            else if (userLang === 'telugu') langToSet = 'te';
            else langToSet = 'en';
        }
    }

    if (!langToSet) langToSet = 'en';

    applyTranslations(langToSet);
});
