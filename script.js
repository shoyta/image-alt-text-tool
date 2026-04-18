// DOM Elements
const uploadZone = document.getElementById('uploadZone');
const imageUpload = document.getElementById('imageUpload');
const selectFileBtn = document.getElementById('selectFileBtn');
const previewContainer = document.getElementById('previewContainer');
const previewImage = document.getElementById('previewImage');
const fileNameDisplay = document.getElementById('fileNameDisplay');
const resultSection = document.getElementById('resultSection');
const altTextDisplay = document.getElementById('altTextDisplay');
const seoAnalysis = document.getElementById('seoAnalysis');
const copyAltBtn = document.getElementById('copyAltBtn');
const regenerateBtn = document.getElementById('regenerateBtn');
const resetBtn = document.getElementById('resetBtn');

let currentImageFile = null;
let currentFileName = '';
let currentAltText = '';

// Smart Keyword Dictionary
const keywordMappings = {
    'offer': 'official job offer letter',
    'letter': 'formal letter document',
    'document': 'important document',
    'certificate': 'achievement certificate',
    'invoice': 'professional invoice document',
    'receipt': 'payment receipt',
    'contract': 'legal contract agreement',
    'resume': 'professional resume CV',
    'cv': 'curriculum vitae document',
    'cat': 'adorable cat sitting gracefully',
    'kitten': 'cute fluffy kitten',
    'dog': 'friendly dog looking happy',
    'puppy': 'playful little puppy',
    'bird': 'colorful bird perched',
    'rabbit': 'cute bunny rabbit',
    'fish': 'beautiful swimming fish',
    'sunset': 'breathtaking sunset over horizon',
    'sunrise': 'peaceful sunrise with warm colors',
    'mountain': 'majestic mountain landscape',
    'beach': 'serene beach with sand and waves',
    'ocean': 'vast blue ocean water',
    'forest': 'dense green forest trees',
    'flower': 'vibrant blooming flower',
    'tree': 'tall green tree with leaves',
    'smile': 'person smiling happily',
    'happy': 'joyful happy person',
    'sad': 'person showing sad expression',
    'family': 'loving family together',
    'baby': 'sweet innocent baby',
    'child': 'young child playing',
    'meeting': 'professional team meeting discussion',
    'presentation': 'business presentation slide',
    'laptop': 'modern laptop computer device',
    'computer': 'desktop computer setup',
    'phone': 'smartphone mobile device',
    'office': 'corporate office workspace',
    'team': 'collaborative team working together',
    'food': 'delicious prepared meal',
    'pizza': 'cheesy hot pizza slice',
    'burger': 'juicy burger with toppings',
    'coffee': 'fresh hot coffee beverage',
    'cake': 'sweet decorated cake dessert',
    'car': 'modern vehicle car',
    'house': 'beautiful residential house',
    'building': 'tall architectural building',
    'product': 'featured product item'
};

const adjectives = ['beautiful', 'nice', 'lovely', 'great', 'amazing', 'wonderful', 'stunning', 'elegant', 'modern', 'classic'];
const actionPhrases = ['showing', 'displaying', 'featuring', 'presenting', 'with', 'capturing'];

function generateSmartAltText(filename) {
    let nameWithoutExt = filename.replace(/\.[^/.]+$/, '');
    let cleaned = nameWithoutExt.replace(/[-_+]/g, ' ');
    cleaned = cleaned.replace(/\b\d+\b/g, '').replace(/\s+/g, ' ').trim();
    
    const lowerCleaned = cleaned.toLowerCase();
    let words = cleaned.split(/\s+/).filter(w => w.length > 0);
    
    if (words.length === 0) {
        return "An interesting visual image showing relevant content";
    }
    
    let matchedKeywords = [];
    
    for (let [keyword, phrase] of Object.entries(keywordMappings)) {
        if (lowerCleaned.includes(keyword)) {
            matchedKeywords.push({ keyword, phrase });
        }
    }
    
    for (let word of words) {
        let lowerWord = word.toLowerCase();
        if (keywordMappings[lowerWord] && !matchedKeywords.find(m => m.keyword === lowerWord)) {
            matchedKeywords.push({ keyword: lowerWord, phrase: keywordMappings[lowerWord] });
        }
    }
    
    let generatedText = '';
    
    if (matchedKeywords.length > 0) {
        let primaryPhrase = matchedKeywords[0].phrase;
        primaryPhrase = primaryPhrase.charAt(0).toUpperCase() + primaryPhrase.slice(1);
        
        if (primaryPhrase.includes('document') || primaryPhrase.includes('letter') || primaryPhrase.includes('certificate')) {
            generatedText = primaryPhrase + ' presented in clear view';
        } 
        else if (primaryPhrase.includes('cat') || primaryPhrase.includes('dog') || primaryPhrase.includes('animal')) {
            let randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)];
            generatedText = `A ${randomAdj} ${primaryPhrase.toLowerCase()} in natural pose`;
        }
        else if (primaryPhrase.includes('sunset') || primaryPhrase.includes('mountain') || primaryPhrase.includes('nature')) {
            generatedText = primaryPhrase + ' captured in stunning detail';
        }
        else {
            generatedText = primaryPhrase + ' ' + actionPhrases[Math.floor(Math.random() * actionPhrases.length)];
        }
        generatedText = generatedText.replace(/\s+/g, ' ').trim();
    }
    else if (words.length >= 1) {
        let mainWords = words.slice(0, 3).join(' ');
        mainWords = mainWords.charAt(0).toUpperCase() + mainWords.slice(1);
        if (words.length === 1) {
            generatedText = `Image showing ${mainWords.toLowerCase()} content`;
        } else {
            generatedText = `${mainWords} ${actionPhrases[0]} visual representation`;
        }
    }
    else {
        generatedText = "A meaningful image with relevant visual content";
    }
    
    if (generatedText.length < 15) {
        generatedText = generatedText + " in clear view";
    }
    
    generatedText = generatedText.replace(/image of image of/gi, 'image of');
    return generatedText;
}

function analyzeSEO(altText, originalFilename) {
    const length = altText.length;
    const wordCount = altText.split(/\s+/).filter(w => w.length > 0).length;
    
    let lengthStatus = '', lengthMessage = '', lengthScore = 0;
    if (length < 10) {
        lengthStatus = 'error';
        lengthMessage = 'Too short! (less than 10 characters)';
        lengthScore = 0;
    } else if (length >= 10 && length < 30) {
        lengthStatus = 'warning';
        lengthMessage = 'Needs improvement (10-30 chars) - add more description';
        lengthScore = 40;
    } else if (length >= 30 && length <= 125) {
        lengthStatus = 'good';
        lengthMessage = 'Good length! (30-125 characters) - Perfect for SEO';
        lengthScore = 100;
    } else {
        lengthStatus = 'warning';
        lengthMessage = 'Too long (>125 chars) - keep it concise';
        lengthScore = 60;
    }
    
    const lowerAlt = altText.toLowerCase();
    const keywordsFromFilename = originalFilename.replace(/\.[^/.]+$/, '').split(/[-_+]/);
    let foundKeywords = [];
    
    for (let kw of keywordsFromFilename) {
        if (kw.length > 2 && lowerAlt.includes(kw.toLowerCase())) {
            foundKeywords.push(kw);
        }
    }
    
    let keywordStatus = '', keywordMessage = '', keywordScore = 0;
    if (foundKeywords.length === 0) {
        keywordStatus = 'warning';
        keywordMessage = '⚠️ Missing keywords from filename. Add terms like: ' + keywordsFromFilename.slice(0, 3).join(', ');
        keywordScore = 30;
    } else if (foundKeywords.length <= 1) {
        keywordStatus = 'warning';
        keywordMessage = `📌 Found 1 keyword: "${foundKeywords[0]}". Add more descriptive terms.`;
        keywordScore = 60;
    } else {
        keywordStatus = 'good';
        keywordMessage = `✅ Great! Keywords detected: ${foundKeywords.slice(0, 3).join(', ')}`;
        keywordScore = 100;
    }
    
    const hasAdjective = /\b(beautiful|adorable|cute|lovely|amazing|stunning|professional|official|majestic|peaceful|vibrant|sweet|happy|modern|classic)\b/i.test(altText);
    let descriptiveStatus = hasAdjective ? 'good' : 'warning';
    let descriptiveMessage = hasAdjective ? '✨ Uses descriptive adjectives' : '➕ Add descriptive words (beautiful, professional, etc.)';
    let descriptiveScore = hasAdjective ? 100 : 50;
    
    let overallScore = Math.round((lengthScore * 0.4) + (keywordScore * 0.35) + (descriptiveScore * 0.25));
    
    let overallGrade = '', overallEmoji = '', overallColor = '';
    if (overallScore >= 80) {
        overallGrade = 'Excellent';
        overallEmoji = '🏆';
        overallColor = '#15803d';
    } else if (overallScore >= 60) {
        overallGrade = 'Good';
        overallEmoji = '👍';
        overallColor = '#ca8a04';
    } else if (overallScore >= 40) {
        overallGrade = 'Needs Improvement';
        overallEmoji = '⚠️';
        overallColor = '#b45309';
    } else {
        overallGrade = 'Poor';
        overallEmoji = '🔴';
        overallColor = '#dc2626';
    }
    
    let feedbackHTML = `
        <div class="score-card">
            <div class="score-badge">
                <span>${overallEmoji}</span> SEO Score: <strong style="color: ${overallColor};">${overallScore}/100</strong> (${overallGrade})
            </div>
            <div style="font-size: 13px; background: #e2e8f0; padding: 4px 12px; border-radius: 40px;">
                📝 ${wordCount} words • ${length} chars
            </div>
        </div>
        <ul class="feedback-list">
            <li>
                <span class="status-${lengthStatus}">${lengthStatus === 'good' ? '✅' : (lengthStatus === 'warning' ? '⚠️' : '❌')}</span>
                <span><strong>Length:</strong> ${lengthMessage}</span>
            </li>
            <li>
                <span class="status-${keywordStatus}">${keywordStatus === 'good' ? '✅' : '⚠️'}</span>
                <span><strong>Keywords:</strong> ${keywordMessage}</span>
            </li>
            <li>
                <span class="status-${descriptiveStatus}">${descriptiveStatus === 'good' ? '✅' : '➕'}</span>
                <span><strong>Description:</strong> ${descriptiveMessage}</span>
            </li>
        </ul>
    `;
    
    return { overallScore, feedbackHTML };
}

function processImage(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file (JPEG, PNG, GIF, WEBP).');
        return;
    }
    
    currentImageFile = file;
    currentFileName = file.name;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImage.src = e.target.result;
        previewContainer.style.display = 'block';
        fileNameDisplay.textContent = `📄 ${file.name}`;
    };
    reader.readAsDataURL(file);
    
    currentAltText = generateSmartAltText(file.name);
    altTextDisplay.textContent = currentAltText;
    
    const seoResult = analyzeSEO(currentAltText, file.name);
    seoAnalysis.innerHTML = seoResult.feedbackHTML;
    
    resultSection.style.display = 'block';
}

function regenerateAltText() {
    if (!currentImageFile) {
        alert('Please upload an image first');
        return;
    }
    currentAltText = generateSmartAltText(currentImageFile.name);
    altTextDisplay.textContent = currentAltText;
    const seoResult = analyzeSEO(currentAltText, currentImageFile.name);
    seoAnalysis.innerHTML = seoResult.feedbackHTML;
    altTextDisplay.style.transform = 'scale(1.02)';
    setTimeout(() => { altTextDisplay.style.transform = 'scale(1)'; }, 200);
}

function resetTool() {
    currentImageFile = null;
    currentFileName = '';
    currentAltText = '';
    previewImage.src = '';
    previewContainer.style.display = 'none';
    resultSection.style.display = 'none';
    imageUpload.value = '';
    fileNameDisplay.textContent = '';
}

function copyAltText() {
    if (!currentAltText) {
        alert('No alt text generated yet. Please upload an image first.');
        return;
    }
    navigator.clipboard.writeText(currentAltText).then(() => {
        const originalText = copyAltBtn.textContent;
        copyAltBtn.textContent = '✅ Copied!';
        copyAltBtn.style.background = '#dcfce7';
        setTimeout(() => {
            copyAltBtn.textContent = originalText;
            copyAltBtn.style.background = '';
        }, 1800);
    }).catch(() => {
        alert('Unable to copy. You can manually select the text.');
    });
}

// Event Listeners
uploadZone.addEventListener('click', (e) => {
    if (e.target.id !== 'selectFileBtn') {
        imageUpload.click();
    }
});

selectFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    imageUpload.click();
});

imageUpload.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
        processImage(e.target.files[0]);
    }
});

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.style.background = '#fffbeb';
    uploadZone.style.borderColor = '#f59e0b';
});

uploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadZone.style.background = '#f9fafc';
    uploadZone.style.borderColor = '#cbd5e1';
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.style.background = '#f9fafc';
    uploadZone.style.borderColor = '#cbd5e1';
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
        processImage(files[0]);
        imageUpload.files = files;
    } else if (files.length > 0) {
        alert('Please drop an image file.');
    }
});

copyAltBtn.addEventListener('click', copyAltText);
regenerateBtn.addEventListener('click', regenerateAltText);
resetBtn.addEventListener('click', resetTool);