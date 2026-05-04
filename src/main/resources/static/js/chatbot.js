document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const closeChat = document.getElementById('closeChat');
    const sendBtn = document.getElementById('sendBtn');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const micBtn = document.getElementById('micBtn');

    // UI Toggles
    if(chatToggle) {
        chatToggle.addEventListener('click', () => chatWindow.classList.toggle('open'));
        closeChat.addEventListener('click', () => chatWindow.classList.remove('open'));
    }

    // --- Multilingual placeholders & welcome messages ---
    const chatPlaceholders = {
        en: 'Speak or type a message...',
        hi: 'बोलें या संदेश टाइप करें...',
        te: 'మాట్లాడండి లేదా సందేశం టైప్ చేయండి...'
    };

    const welcomeMessages = {
        en: 'Namaste! I am the Bhooraksha Assistant. Ask me about your land rights, how to use the map, or check your application status.',
        hi: 'नमस्ते! मैं भूरक्षा सहायक हूँ। भूमि अधिकार, नक्शा उपयोग, या आवेदन स्थिति के बारे में पूछें।',
        te: 'నమస్కారం! నేను భూరక్షా అసిస్టెంట్. భూమి హక్కులు, మ్యాప్ వినియోగం, లేదా దరఖాస్తు స్థితి గురించి అడగండి.'
    };

    const disclaimerMessages = {
        en: 'Disclaimer: This is for awareness only, not legal advice.',
        hi: 'अस्वीकरण: यह केवल जागरूकता के लिए है, कानूनी सलाह नहीं।',
        te: 'నిరాకరణ: ఇది అవగాహన కోసం మాత్రమే, చట్టపరమైన సలహా కాదు.'
    };

    function updateChatLanguage() {
        const lang = getCurrentLang();
        // Update placeholder
        if(chatInput) chatInput.placeholder = chatPlaceholders[lang] || chatPlaceholders['en'];
        // Update initial bot messages using data-auto-msg attributes
        if (chatMessages) {
            const welcomeEl = chatMessages.querySelector('.message.bot[data-auto-msg="welcome"]');
            const disclaimerEl = chatMessages.querySelector('.message.bot[data-auto-msg="disclaimer"]');
            if (welcomeEl) welcomeEl.textContent = welcomeMessages[lang] || welcomeMessages['en'];
            if (disclaimerEl) disclaimerEl.textContent = disclaimerMessages[lang] || disclaimerMessages['en'];
        }
    }

    // Expose globally so i18n.js setLanguage() can call it
    window.updateChatLanguage = updateChatLanguage;

    // --- Multilingual Knowledge Base ---
    const kb = {
        en: [
            { keywords: ['hello', 'hi', 'namaste', 'hey'], response: "Namaste! How can I assist you with your land rights today?" },
            { keywords: ['fra', 'forest rights act', '2006', 'forest rights'], response: "The Forest Rights Act (FRA) 2006 grants legal recognition to the rights of traditional forest-dwelling communities. You can claim land you have been cultivating before December 13, 2005." },
            { keywords: ['dispute', 'conflict', 'eviction', 'remove'], response: "If you are facing eviction or a land dispute, do not panic. Section 4(5) of the FRA protects you from eviction until the verification process is complete. Please consult the local Gram Sabha." },
            { keywords: ['status', 'pending', 'approved', 'check'], response: "Check your Dashboard section for real-time status of your land applications. You can also use the Search Lands feature to find specific records." },
            { keywords: ['mark', 'map', 'draw', 'boundary'], response: "To mark land, go to the 'Map View' tab, click the polygon icon on the left, then click on the map to draw your land boundaries. Double-click to finish." },
            { keywords: ['upload', 'document', 'file', 'pdf'], response: "Go to the 'Documents' section in the sidebar. Click the upload area to select your PDF, PNG, or JPG files. They will be sent to the admin for verification." },
            { keywords: ['search', 'find', 'locate'], response: "Use the 'Search Lands' feature in the sidebar to find lands by title, region, or owner name. Click any result to see map location and documents." },
            { keywords: ['pesa', 'panchayat', 'gram sabha'], response: "The PESA Act 1996 (Panchayats Extension to Scheduled Areas) ensures self-governance through traditional Gram Sabhas for tribal communities." },
            { keywords: ['help', 'what can you do', 'features'], response: "I can help you with: 🗺️ Land marking on maps, 📄 Document uploads, 🔍 Searching lands, ⚖️ Legal rights info (FRA, PESA), and 📊 Checking application status." },
            { keywords: ['thank', 'thanks', 'dhanyavaad'], response: "You're welcome! Feel free to ask anytime. Jai Hind! 🇮🇳" }
        ],
        hi: [
            { keywords: ['नमस्ते', 'हैलो', 'हेलो', 'namaste', 'hello', 'hi'], response: "नमस्ते! मैं आज आपके भूमि अधिकारों में कैसे मदद कर सकता हूँ?" },
            { keywords: ['वन', 'अधिकार', 'कानून', '2006', 'fra', 'forest'], response: "वन अधिकार अधिनियम (FRA) 2006 पारंपरिक वन-निवासी समुदायों के अधिकारों को कानूनी मान्यता देता है। आप 13 दिसंबर 2005 से पहले खेती कर रहे भूमि पर दावा कर सकते हैं।" },
            { keywords: ['विवाद', 'बेदखल', 'निकालना', 'dispute'], response: "अगर आपको बेदखली या भूमि विवाद का सामना है, तो घबराएं नहीं। FRA की धारा 4(5) आपको सत्यापन प्रक्रिया पूरी होने तक बेदखली से बचाती है। कृपया स्थानीय ग्राम सभा से संपर्क करें।" },
            { keywords: ['स्थिति', 'पेंडिंग', 'स्वीकृत', 'status', 'pending'], response: "अपने भूमि आवेदनों की रीयल-टाइम स्थिति के लिए डैशबोर्ड सेक्शन देखें। आप विशिष्ट रिकॉर्ड खोजने के लिए भूमि खोज सुविधा का भी उपयोग कर सकते हैं।" },
            { keywords: ['नक्शा', 'मानचित्र', 'चिह्नित', 'map', 'mark'], response: "भूमि चिह्नित करने के लिए, 'मैप व्यू' टैब पर जाएं, बाएं तरफ पॉलीगॉन आइकन पर क्लिक करें, फिर मानचित्र पर क्लिक करके अपनी भूमि सीमाएं बनाएं।" },
            { keywords: ['अपलोड', 'दस्तावेज़', 'फाइल', 'upload', 'document'], response: "साइडबार में 'दस्तावेज़' सेक्शन पर जाएं। अपनी PDF, PNG, या JPG फाइलें अपलोड करें। वे एडमिन द्वारा सत्यापन के लिए भेजी जाएंगी।" },
            { keywords: ['खोज', 'ढूंढ', 'search', 'find'], response: "साइडबार में 'भूमि खोजें' सुविधा का उपयोग करके शीर्षक, क्षेत्र, या मालिक के नाम से भूमि खोजें।" },
            { keywords: ['मदद', 'सहायता', 'help'], response: "मैं आपकी मदद कर सकता हूँ: 🗺️ नक्शे पर भूमि चिह्नित करना, 📄 दस्तावेज़ अपलोड, 🔍 भूमि खोज, ⚖️ कानूनी अधिकार जानकारी, और 📊 आवेदन स्थिति जांच।" },
            { keywords: ['धन्यवाद', 'शुक्रिया', 'thank'], response: "आपका स्वागत है! कभी भी पूछें। जय हिंद! 🇮🇳" }
        ],
        te: [
            { keywords: ['నమస్కారం', 'హలో', 'నమస్తే', 'namaste', 'hello', 'hi'], response: "నమస్కారం! మీ భూమి హక్కుల విషయంలో నేను ఎలా సహాయం చేయగలను?" },
            { keywords: ['అటవీ', 'హక్కులు', 'చట్టం', '2006', 'fra', 'forest'], response: "అటవీ హక్కుల చట్టం (FRA) 2006 సంప్రదాయ అటవీ నివాస సమాజాల హక్కులకు చట్టపరమైన గుర్తింపు ఇస్తుంది. 2005 డిసెంబర్ 13 కంటే ముందు మీరు సాగు చేస్తున్న భూమిపై దావా చేయవచ్చు." },
            { keywords: ['వివాదం', 'తొలగింపు', 'dispute', 'eviction'], response: "మీరు తొలగింపు లేదా భూమి వివాదాన్ని ఎదుర్కొంటుంటే, భయపడకండి. FRA సెక్షన్ 4(5) ధృవీకరణ ప్రక్రియ పూర్తయ్యే వరకు మిమ్మల్ని తొలగింపు నుండి రక్షిస్తుంది. దయచేసి స్థానిక గ్రామ సభను సంప్రదించండి." },
            { keywords: ['స్థితి', 'పెండింగ్', 'ఆమోదం', 'status', 'pending'], response: "మీ భూమి దరఖాస్తుల రియల్-టైమ్ స్థితి కోసం డాష్‌బోర్డ్ సెక్షన్ చూడండి. నిర్దిష్ట రికార్డులను కనుగొనడానికి భూమి శోధన ఫీచర్ ఉపయోగించండి." },
            { keywords: ['మ్యాప్', 'పటం', 'గుర్తించు', 'map', 'mark'], response: "భూమిని గుర్తించడానికి, 'మ్యాప్ వ్యూ' ట్యాబ్‌కు వెళ్ళండి, ఎడమవైపు పాలిగాన్ ఐకాన్‌పై క్లిక్ చేయండి, మ్యాప్‌పై మీ భూమి హద్దులను గీయండి." },
            { keywords: ['అప్‌లోడ్', 'పత్రం', 'ఫైల్', 'upload', 'document'], response: "సైడ్‌బార్‌లో 'పత్రాలు' సెక్షన్‌కు వెళ్ళండి. మీ PDF, PNG లేదా JPG ఫైళ్ళను అప్‌లోడ్ చేయండి. అవి అడ్మిన్ ధృవీకరణ కోసం పంపబడతాయి." },
            { keywords: ['శోధన', 'వెతుకు', 'search', 'find'], response: "సైడ్‌బార్‌లో 'భూమి శోధన' ఫీచర్ ఉపయోగించి శీర్షిక, ప్రాంతం లేదా యజమాని పేరు ద్వారా భూమిని కనుగొనండి." },
            { keywords: ['సహాయం', 'help'], response: "నేను సహాయం చేయగలను: 🗺️ మ్యాప్‌పై భూమి గుర్తించడం, 📄 పత్రాల అప్‌లోడ్, 🔍 భూమి శోధన, ⚖️ చట్టపరమైన హక్కుల సమాచారం, మరియు 📊 దరఖాస్తు స్థితి తనిఖీ." },
            { keywords: ['ధన్యవాదాలు', 'thank'], response: "మీకు స్వాగతం! ఎప్పుడైనా అడగండి. జై హింద్! 🇮🇳" }
        ]
    };

    function getCurrentLang() {
        return localStorage.getItem('lang') || 'en';
    }

    function getBotResponse(input) {
        let text = input.toLowerCase();
        const lang = getCurrentLang();
        
        // Try current language first
        const langRules = kb[lang] || kb['en'];
        for (let rule of langRules) {
            if (rule.keywords.some(kw => text.includes(kw))) {
                return rule.response;
            }
        }
        
        // Fallback: try English if current lang didn't match
        if (lang !== 'en') {
            for (let rule of kb['en']) {
                if (rule.keywords.some(kw => text.includes(kw))) {
                    return rule.response;
                }
            }
        }

        // Default responses per language
        const defaults = {
            en: "I'm sorry, I don't understand. Could you rephrase? Try asking about: land rights, FRA, map marking, document upload, or search. For official advice, contact your Gram Sabha.",
            hi: "क्षमा करें, मैं समझ नहीं पाया। कृपया दोबारा पूछें। आप पूछ सकते हैं: भूमि अधिकार, वन अधिकार, नक्शा, दस्तावेज़, या खोज के बारे में। आधिकारिक सलाह के लिए ग्राम सभा से संपर्क करें।",
            te: "క్షమించండి, నాకు అర్థం కాలేదు. దయచేసి మళ్ళీ అడగండి. మీరు అడగవచ్చు: భూమి హక్కులు, అటవీ హక్కులు, మ్యాప్, పత్రాలు, లేదా శోధన గురించి. అధికారిక సలహా కోసం గ్రామ సభను సంప్రదించండి."
        };
        return defaults[lang] || defaults['en'];
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        if(sender === 'bot') {
            speakText(text);
        }
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if(text) {
            addMessage(text, 'user');
            chatInput.value = '';
            
            // Bot reply
            setTimeout(() => {
                const reply = getBotResponse(text);
                addMessage(reply, 'bot');
            }, 800);
        }
    }

    if(sendBtn) {
        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') handleSend();
        });
    }

    // --- Voice Assistant Integration (Web Speech API) ---
    let recognition;
    let isRecording = false;

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = function() {
            isRecording = true;
            if(micBtn) {
                micBtn.classList.add('voice-active');
                micBtn.style.background = 'linear-gradient(135deg, #D32F2F, #B71C1C)';
                micBtn.style.color = 'white';
                micBtn.style.borderRadius = '50%';
                micBtn.style.animation = 'pulse 1s infinite';
            }
            const lang = getCurrentLang();
            const placeholders = {
                en: '🎙️ Listening... Speak now',
                hi: '🎙️ सुन रहा हूँ... बोलिए',
                te: '🎙️ వింటున్నాను... మాట్లాడండి'
            };
            if(chatInput) chatInput.placeholder = placeholders[lang] || placeholders['en'];
        };

        recognition.onresult = function(event) {
            let finalTranscript = '';
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            if(chatInput) {
                chatInput.value = finalTranscript || interimTranscript;
            }
            if(finalTranscript && finalTranscript.trim() !== '') {
                handleSend();
            }
        };

        recognition.onerror = function(event) {
            console.error("Speech error:", event.error);
            stopRecording();
            const lang = getCurrentLang();
            if (event.error === 'not-allowed') {
                const msgs = {
                    en: "Microphone access was denied. Please allow microphone access in your browser settings.",
                    hi: "माइक्रोफ़ोन एक्सेस अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन एक्सेस की अनुमति दें।",
                    te: "మైక్రోఫోన్ యాక్సెస్ నిరాకరించబడింది. దయచేసి మీ బ్రౌజర్ సెట్టింగ్స్‌లో మైక్రోఫోన్ యాక్సెస్‌ను అనుమతించండి."
                };
                alert(msgs[lang] || msgs['en']);
            } else if (event.error === 'no-speech') {
                const msgs = {
                    en: "No speech detected. Please try again.",
                    hi: "कोई आवाज नहीं मिली। कृपया फिर से कोशिश करें।",
                    te: "ఏ మాటలు గుర్తించబడలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి."
                };
                addMessage(msgs[lang] || msgs['en'], 'bot');
            }
        };

        recognition.onend = function() {
            stopRecording();
        };
    } else {
        console.log("Speech Recognition not supported in this browser.");
        if(micBtn) micBtn.style.display = 'none';
    }

    function stopRecording() {
        isRecording = false;
        if(micBtn) {
            micBtn.classList.remove('voice-active');
            micBtn.style.background = '';
            micBtn.style.color = '';
            micBtn.style.animation = '';
        }
        const lang = getCurrentLang();
        if(chatInput) chatInput.placeholder = chatPlaceholders[lang] || chatPlaceholders['en'];
    }

    if(micBtn) {
        micBtn.addEventListener('click', () => {
            if(!recognition) {
                alert("Voice recognition is not supported in your browser. Please use Chrome or Edge.");
                return;
            }
            if(isRecording) {
                recognition.stop();
            } else {
                // Set language for recognition based on UI language
                const langMap = { 'en': 'en-IN', 'hi': 'hi-IN', 'te': 'te-IN' };
                const currentLang = getCurrentLang();
                recognition.lang = langMap[currentLang] || 'en-IN';
                
                try {
                    recognition.start();
                } catch(e) {
                    console.warn("Recognition already started", e);
                }
            }
        });
    }

    // --- Text-to-Speech (TTS) for bot responses ---
    // Pre-load voices (some browsers load asynchronously)
    let voicesLoaded = false;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => { voicesLoaded = true; };
        window.speechSynthesis.getVoices(); // trigger load
    }

    function speakText(text) {
        if(!('speechSynthesis' in window)) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Map UI language to speech language
        const langMap = { 'en': 'en-IN', 'hi': 'hi-IN', 'te': 'te-IN' };
        const currentLang = getCurrentLang();
        utterance.lang = langMap[currentLang] || 'en-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1.0;

        // Try to find the best matching voice
        const voices = window.speechSynthesis.getVoices();
        const targetLangCode = langMap[currentLang] || 'en-IN';
        
        // Priority: exact match > partial match > any
        let bestVoice = voices.find(v => v.lang === targetLangCode);
        if (!bestVoice) {
            bestVoice = voices.find(v => v.lang.startsWith(currentLang));
        }
        if (!bestVoice && currentLang === 'hi') {
            bestVoice = voices.find(v => v.lang.includes('hi'));
        }
        if (!bestVoice && currentLang === 'te') {
            bestVoice = voices.find(v => v.lang.includes('te'));
        }
        if (bestVoice) {
            utterance.voice = bestVoice;
        }

        window.speechSynthesis.speak(utterance);
    }

    // Set correct placeholder on initial load
    updateChatLanguage();

    // Mark initial auto-messages with data attributes for language update tracking
    if (chatMessages) {
        const initMsgs = chatMessages.querySelectorAll('.message.bot');
        if (initMsgs.length >= 1) initMsgs[0].dataset.autoMsg = 'welcome';
        if (initMsgs.length >= 2) initMsgs[initMsgs.length - 1].dataset.autoMsg = 'disclaimer';
        // Translate initial messages to saved language immediately
        const savedLang = getCurrentLang();
        if (savedLang !== 'en') {
            if (initMsgs[0]) initMsgs[0].textContent = welcomeMessages[savedLang] || welcomeMessages['en'];
            if (initMsgs.length >= 2) initMsgs[initMsgs.length - 1].textContent = disclaimerMessages[savedLang] || disclaimerMessages['en'];
        }
    }
});
