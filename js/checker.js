/* ===========================================
   CyberShield Toolkit
   Password Strength Checker
   Part 1
=========================================== */

const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");
const clearPassword = document.getElementById("clearPassword");

const strengthBar = document.getElementById("strengthBar");

const strengthText = document.getElementById("strengthText");
const scoreText = document.getElementById("scoreText");
const entropyText = document.getElementById("entropyText");
const crackTimeText = document.getElementById("crackTimeText");

const suggestionList = document.getElementById("suggestionList");

const lengthCheck = document.getElementById("lengthCheck");
const upperCheck = document.getElementById("upperCheck");
const lowerCheck = document.getElementById("lowerCheck");
const numberCheck = document.getElementById("numberCheck");
const symbolCheck = document.getElementById("symbolCheck");
const repeatCheck = document.getElementById("repeatCheck");
const commonCheck = document.getElementById("commonCheck");

/* ============================= */

const COMMON_PASSWORDS = [

"password",
"password123",
"123456",
"12345678",
"123456789",
"qwerty",
"qwerty123",
"abc123",
"admin",
"welcome",
"letmein",
"iloveyou",
"dragon",
"football",
"monkey",
"login",
"master",
"hello",
"india123",
"pass@123"

];

/* ============================= */

passwordInput.addEventListener("input", analyzePassword);

togglePassword.addEventListener("click", () => {

    passwordInput.type =
        passwordInput.type === "password"
            ? "text"
            : "password";

});

clearPassword.addEventListener("click", () => {

    passwordInput.value = "";

    analyzePassword();

});

/* ============================= */

function analyzePassword(){

    const password = passwordInput.value;

    if(password.length === 0){

    strengthBar.style.width = "0%";

    strengthText.textContent = "—";

    scoreText.textContent = "0 / 100";

    entropyText.textContent = "0 bits";

    crackTimeText.textContent = "—";

    updateChecklist(
        false,
        false,
        false,
        false,
        false,
        false,
        false
    );

    updateSuggestions([
        "Start typing your password to analyze its security."
    ]);

    return;

}

    let score = 0;

    let suggestions = [];

    const hasUpper = /[A-Z]/.test(password);

    const hasLower = /[a-z]/.test(password);

    const hasNumber = /[0-9]/.test(password);

    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    const goodLength = password.length >= 12;

    const repeated = hasRepeatedChars(password);

    const common = isCommonPassword(password);

    const sequential = hasSequentialPattern(password);

    /* ---------------- */

    if(goodLength) score += 25;

    if(hasUpper) score += 15;

    if(hasLower) score += 15;

    if(hasNumber) score += 15;

    if(hasSymbol) score += 20;

    if(!repeated) score += 5;

    if(!common) score += 5;

    if(!sequential) score += 5;

    score += diversityBonus(password);

if(containsSpaces(password))
    score -= 5;

if(containsEmail(password))
    score -= 10;

if(containsOnlyLetters(password))
    score -= 15;

if(containsOnlyNumbers(password))
    score -= 20;

score = Math.max(0, Math.min(score, 100));

    /* ---------------- */

    updateChecklist(
        goodLength,
        hasUpper,
        hasLower,
        hasNumber,
        hasSymbol,
        repeated,
        common
    );

    /* ---------------- */

    if(!goodLength)
        suggestions.push("Use at least 12 characters.");

    if(!hasUpper)
        suggestions.push("Add uppercase letters.");

    if(!hasLower)
        suggestions.push("Add lowercase letters.");

    if(!hasNumber)
        suggestions.push("Include numbers.");

    if(!hasSymbol)
        suggestions.push("Include special characters.");

    if(repeated)
        suggestions.push("Avoid repeated characters.");

    if(common)
        suggestions.push("Avoid common passwords.");

    if(sequential)
        suggestions.push("Avoid sequential patterns.");

    if(password.length === 0){

    suggestions = [
        "Start typing your password.",
        "Use at least 12 characters.",
        "Include uppercase and lowercase letters.",
        "Include numbers and special characters."
    ];

}

    updateSuggestions(suggestions);

    updateMeter(score);

    updateLabels(score,password);

}

/* ============================= */

function updateMeter(score){

    strengthBar.style.width = score + "%";

    if(score<25){

        strengthBar.style.background="#ff4d67";

    }

    else if(score<45){

        strengthBar.style.background="#ff914d";

    }

    else if(score<65){

        strengthBar.style.background="#ffcc33";

    }

    else if(score<85){

        strengthBar.style.background="#6bd968";

    }

    else{

        strengthBar.style.background="#21d07a";

    }

}

/* ============================= */

function updateLabels(score,password){

    scoreText.textContent = score + " / 100";

    entropyText.textContent =
        calculateEntropy(password) + " bits";

    crackTimeText.textContent =
        estimateCrackTime(
            calculateEntropy(password)
        );

    strengthText.textContent =
        getStrengthLabel(score);

}

/* ============================= */

function calculateEntropy(password){

    if(password.length === 0)
        return 0;

    let pool = 0;

    if(/[a-z]/.test(password))
        pool += 26;

    if(/[A-Z]/.test(password))
        pool += 26;

    if(/[0-9]/.test(password))
        pool += 10;

    if(/[^A-Za-z0-9]/.test(password))
        pool += 33;

    if(pool === 0)
        return 0;

    return Math.round(
        password.length *
        Math.log2(pool)
    );

}

/* ============================= */

function estimateCrackTime(bits){

    if(bits === 0)
        return "—";

    // Assume attacker can make
    // 10 billion guesses per second

    const guessesPerSecond = 1e10;

    const totalCombinations = Math.pow(2, bits);

    const seconds = totalCombinations / guessesPerSecond;

    if(seconds < 1)
        return "Less than 1 second";

    if(seconds < 60)
        return `${Math.round(seconds)} seconds`;

    if(seconds < 3600)
        return `${Math.round(seconds / 60)} minutes`;

    if(seconds < 86400)
        return `${Math.round(seconds / 3600)} hours`;

    if(seconds < 2592000)
        return `${Math.round(seconds / 86400)} days`;

    if(seconds < 31536000)
        return `${Math.round(seconds / 2592000)} months`;

    if(seconds < 3153600000)
        return `${Math.round(seconds / 31536000)} years`;

    if(seconds < 315360000000)
        return `${Math.round(seconds / 3153600000)} centuries`;

    if(seconds < 3153600000000000)
        return `${(seconds / 31536000000000).toFixed(1)} million years`;

    return `${(seconds / 31536000000000000).toFixed(1)} billion years`;

}

/* ============================= */

function getStrengthLabel(score){

    if(score<25)
        return "Very Weak";

    if(score<45)
        return "Weak";

    if(score<65)
        return "Fair";

    if(score<85)
        return "Strong";

    return "Very Strong";

}
/* ===========================================
   CyberShield Toolkit
   Password Strength Checker
   Part 2
=========================================== */

/* =============================
   CHECKLIST
============================= */

function updateChecklist(
    goodLength,
    hasUpper,
    hasLower,
    hasNumber,
    hasSymbol,
    repeated,
    common
){

    setCheck(lengthCheck, goodLength, "Minimum 12 characters");

    setCheck(upperCheck, hasUpper, "Uppercase letter");

    setCheck(lowerCheck, hasLower, "Lowercase letter");

    setCheck(numberCheck, hasNumber, "Number");

    setCheck(symbolCheck, hasSymbol, "Special character");

    setCheck(repeatCheck, !repeated, "No repeated patterns");

    setCheck(commonCheck, !common, "Not a common password");

}

/* ============================= */

function setCheck(element, passed, text){

    if(passed){

        element.textContent = "✅ " + text;

        element.style.color = "#21d07a";

    }

    else{

        element.textContent = "❌ " + text;

        element.style.color = "#ff4d67";

    }

}

/* =============================
   SUGGESTIONS
============================= */

function updateSuggestions(list){

    suggestionList.innerHTML = "";

    if(list.length === 0){

        const li = document.createElement("li");

        li.textContent =
        "Excellent! Your password meets all recommended security requirements.";

        li.style.color = "#21d07a";

        suggestionList.appendChild(li);

        return;

    }

    list.forEach(item=>{

        const li = document.createElement("li");

        li.textContent = item;

        suggestionList.appendChild(li);

    });

}

/* =============================
   COMMON PASSWORD CHECK
============================= */

function isCommonPassword(password){

    if(password.length===0)
        return false;

    return COMMON_PASSWORDS.includes(
        password.toLowerCase()
    );

}

/* =============================
   REPEATED CHARACTERS
============================= */

function hasRepeatedChars(password){

    if(password.length===0)
        return false;

    return /(.)\1{2,}/.test(password);

}

/* =============================
   SEQUENTIAL PATTERNS
============================= */

function hasSequentialPattern(password){

    const lower=password.toLowerCase();

    const patterns=[

        "1234",
        "2345",
        "3456",
        "4567",
        "5678",
        "6789",

        "abcd",
        "bcde",
        "cdef",
        "defg",
        "efgh",

        "qwer",
        "asdf",
        "zxcv"

    ];

    return patterns.some(pattern=>
        lower.includes(pattern)
    );

}

/* =============================
   OPTIONAL BONUS CHECKS
============================= */

function containsSpaces(password){

    return /\s/.test(password);

}

function containsEmail(password){

    return /@.*\./.test(password);

}

function containsOnlyLetters(password){

    return /^[A-Za-z]+$/.test(password);

}

function containsOnlyNumbers(password){

    return /^[0-9]+$/.test(password);

}

/* =============================
   PASSWORD SCORE BOOST
============================= */

function uniqueCharacterCount(password){

    return new Set(password).size;

}

function diversityBonus(password){

    const unique=uniqueCharacterCount(password);

    if(unique>=15)
        return 10;

    if(unique>=10)
        return 5;

    return 0;

}

/* =============================
   STRENGTH COLOR (OPTIONAL)
============================= */

function getStrengthColor(score){

    if(score<25)
        return "#ff4d67";

    if(score<45)
        return "#ff914d";

    if(score<65)
        return "#ffcc33";

    if(score<85)
        return "#7bdc65";

    return "#21d07a";

}

/* =============================
   INITIALIZE
============================= */

passwordInput.value = "";

strengthBar.style.width = "0%";

strengthText.textContent = "—";

scoreText.textContent = "0 / 100";

entropyText.textContent = "0 bits";

crackTimeText.textContent = "—";

updateChecklist(
    false,
    false,
    false,
    false,
    false,
    false,
    false
);

updateSuggestions([
    "Start typing your password to analyze its security."
]);