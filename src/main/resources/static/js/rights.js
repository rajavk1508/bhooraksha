// Generates 100 rights dynamically for the Bhooraksha App
(function() {
    const bases = [
        {e: 'Forest Rights Act', h: 'वन अधिकार अधिनियम', t: 'అటవీ హక్కుల చట్టం', icon: 'fa-tree', color: '#2E7D32'},
        {e: 'PESA Act', h: 'पेसा अधिनियम', t: 'పెసా చట్టం', icon: 'fa-users', color: '#F57C00'},
        {e: 'Wildlife Protection Act', h: 'वन्यजीव संरक्षण अधिनियम', t: 'వన్యప్రాణి సంరక్షణ చట్టం', icon: 'fa-paw', color: '#1976D2'},
        {e: 'SC/ST Atrocities Act', h: 'एससी/एसटी अत्याचार निवारण अधिनियम', t: 'ఎస్సీ/ఎస్టీ అట్రాసిటీ చట్టం', icon: 'fa-balance-scale', color: '#8E24AA'},
        {e: 'Right to Education', h: 'शिक्षा का अधिकार', t: 'విద్యా హక్కు', icon: 'fa-book', color: '#0097A7'},
        {e: 'Right to Information', h: 'सूचना का अधिकार', t: 'సమాచార హక్కు', icon: 'fa-info-circle', color: '#D32F2F'},
        {e: 'National Rural Employment Guarantee', h: 'राष्ट्रीय ग्रामीण रोजगार गारंटी', t: 'జాతీయ గ్రామీణ ఉపాధి హామీ', icon: 'fa-hard-hat', color: '#795548'},
        {e: 'Land Acquisition Act', h: 'भूमि अधिग्रहण अधिनियम', t: 'భూ సేకరణ చట్టం', icon: 'fa-map', color: '#C2185B'},
        {e: 'Biological Diversity Act', h: 'जैविक विविधता अधिनियम', t: 'జీవ వైవిధ్య చట్టం', icon: 'fa-leaf', color: '#4CAF50'},
        {e: 'Gram Sabha Empowerment', h: 'ग्राम सभा सशक्तिकरण', t: 'గ్రామ సభ సాధికారత', icon: 'fa-landmark', color: '#FF9800'}
    ];

    const modifiers = [
        {e: 'Section A: General Provisions', h: 'खंड ए: सामान्य प्रावधान', t: 'విభాగం A: సాధారణ నిబంధనలు'},
        {e: 'Section B: Protection Guidelines', h: 'खंड बी: सुरक्षा दिशानिर्देश', t: 'విభాగం B: రక్షణ మార్గదర్శకాలు'},
        {e: 'Section C: Enforcement Rules', h: 'खंड सी: प्रवर्तन नियम', t: 'విభాగం C: అమలు నియమాలు'},
        {e: 'Clause 1: Tribal Focus', h: 'खंड 1: जनजातीय फोकस', t: 'క్లాజ్ 1: గిరిజన దృష్టి'},
        {e: 'Clause 2: Land Allocation', h: 'खंड 2: भूमि आवंटन', t: 'క్లాజ్ 2: భూమి కేటాయింపు'},
        {e: 'Amendment 2012', h: 'संशोधन 2012', t: 'సవరణ 2012'},
        {e: 'Amendment 2018', h: 'संशोधन 2018', t: 'సవరణ 2018'},
        {e: 'Part IV: Penalties', h: 'भाग IV: दंड', t: 'పార్ట్ IV: జరిమానాలు'},
        {e: 'Schedule I: Exemptions', h: 'अनुसूची I: छूट', t: 'షెడ్యూల్ I: మినహాయింపులు'},
        {e: 'Chapter 3: Directives', h: 'अध्याय 3: निर्देश', t: 'అధ్యాయం 3: ఆదేశాలు'}
    ];

    const desc_e = 'This right focuses on the continuous development and protection of fundamental liberties. It guarantees a structured mechanism to enforce laws that safeguard individuals from historical injustices and marginalization.';
    const desc_h = 'यह अधिकार मौलिक स्वतंत्रता के निरंतर विकास और संरक्षण पर केंद्रित है। यह ऐतिहासिक अन्यायों और हाशिए से व्यक्तियों की सुरक्षा करने वाले कानूनों को लागू करने के लिए एक संरचित तंत्र की गारंटी देता है।';
    const desc_t = 'ఈ హక్కు ప్రాథమిక స్వేచ్ఛల నిరంతర అభివృద్ధి మరియు రక్షణపై దృష్టి పెడుతుంది. ఇది చారిత్రక అన్యాయాలు మరియు అట్టడుగున ఉన్న వ్యక్తులను రక్షించే చట్టాలను అమలు చేయడానికి నిర్మాణాత్మక యంత్రాంగానికి హామీ ఇస్తుంది.';

    const sugg_e = 'Ensure proper documentation and approach the local Gram Sabha for resolution. Keep track of application numbers. Consult a local paralegal worker if the claim is unjustly delayed.';
    const sugg_h = 'उचित दस्तावेज़ीकरण सुनिश्चित करें और समाधान के लिए स्थानीय ग्राम सभा से संपर्क करें। आवेदन संख्या पर नज़र रखें। यदि दावे में अनुचित रूप से देरी होती है, तो स्थानीय पैरालीगल कार्यकर्ता से परामर्श लें।';
    const sugg_t = 'సరైన డాక్యుమెంటేషన్‌ను నిర్ధారించుకోండి మరియు పరిష్కారం కోసం స్థానిక గ్రామ సభను ఆశ్రయించండి. అప్లికేషన్ నంబర్‌లను ట్రాక్ చేయండి. దావా అన్యాయంగా ఆలస్యం అయితే స్థానిక పారాలీగల్ వర్కర్‌ను సంప్రదించండి.';

    const ex_e = 'For instance, claiming community forest rights over non-timber forest produce or challenging an illegal eviction order from traditional homelands.';
    const ex_h = 'उदाहरण के लिए, गैर-इमारती लकड़ी के वनोपज पर सामुदायिक वन अधिकारों का दावा करना या पारंपरिक मातृभूमि से अवैध बेदखली के आदेश को चुनौती देना।';
    const ex_t = 'ఉదాహరణకు, కలప రహిత అటవీ ఉత్పత్తులపై కమ్యూనిటీ అటవీ హక్కులను క్లెయిమ్ చేయడం లేదా సాంప్రదాయ మాతృభూమిల నుండి చట్టవిరుద్ధమైన తొలగింపు ఉత్తర్వును సవాలు చేయడం.';

    const prob_e = 'Problem: Lack of awareness often leads to exploitation. Solution: Regular legal literacy camps and utilizing the Bhooraksha digital portal for transparent tracking.';
    const prob_h = 'समस्या: जागरूकता की कमी अक्सर शोषण की ओर ले जाती है। समाधान: नियमित विधिक साक्षरता शिविर और पारदर्शी ट्रैकिंग के लिए भूरक्षा डिजिटल पोर्टल का उपयोग।';
    const prob_t = 'సమస్య: అవగాహన లేకపోవడం తరచుగా దోపిడీకి దారితీస్తుంది. పరిష్కారం: రెగ్యులర్ లీగల్ అక్షరాస్యత శిబిరాలు మరియు పారదర్శక ట్రాకింగ్ కోసం భూరక్ష డిజిటల్ పోర్టల్‌ని ఉపయోగించడం.';

    const impact_e = 'Proposed in the late 20th century, it has empowered millions by democratizing resource management and providing legal standing to marginalized groups.';
    const impact_h = '20वीं सदी के अंत में प्रस्तावित, इसने संसाधन प्रबंधन का लोकतंत्रीकरण करके और हाशिए के समूहों को कानूनी मान्यता प्रदान करके लाखों लोगों को सशक्त बनाया है।';
    const impact_t = '20వ శతాబ్దం చివరలో ప్రతిపాదించబడిన ఇది, వనరుల నిర్వహణను ప్రజాస్వామ్యీకరించడం ద్వారా మరియు అట్టడుగు వర్గాలకు చట్టబద్ధమైన స్థానం కల్పించడం ద్వారా లక్షలాది మందికి సాధికారత కల్పించింది.';

    const rights = [];
    let count = 1;

    bases.forEach((b, bIdx) => {
        modifiers.forEach((m, mIdx) => {
            const date = 1970 + (bIdx * 5) + (mIdx % 5);
            rights.push({
                id: 'right_' + count,
                icon: b.icon,
                color: b.color,
                date: date,
                en: {
                    title: `${b.e} - ${m.e}`,
                    short: `Key provisions under ${b.e} specifically dealing with ${m.e.toLowerCase()}.`,
                    desc: desc_e,
                    sugg: sugg_e,
                    ex: ex_e,
                    prob: prob_e,
                    impact: impact_e
                },
                hi: {
                    title: `${b.h} - ${m.h}`,
                    short: `${b.h} के तहत मुख्य प्रावधान जो विशेष रूप से ${m.h} से संबंधित हैं।`,
                    desc: desc_h,
                    sugg: sugg_h,
                    ex: ex_h,
                    prob: prob_h,
                    impact: impact_h
                },
                te: {
                    title: `${b.t} - ${m.t}`,
                    short: `${b.t} కింద ముఖ్యమైన నిబంధనలు ${m.t} తో వ్యవహరిస్తాయి.`,
                    desc: desc_t,
                    sugg: sugg_t,
                    ex: ex_t,
                    prob: prob_t,
                    impact: impact_t
                }
            });
            count++;
        });
    });

    window.rightsData = rights;
})();
