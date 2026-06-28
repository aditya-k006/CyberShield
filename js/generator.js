/* ===========================================
   CyberShield Toolkit
   Password Generator
=========================================== */

const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const excludeSimilar = document.getElementById("excludeSimilar");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const generatedPassword = document.getElementById("generatedPassword");

/* =============================
   CHARACTER SETS
============================= */

const UPPERCASE =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const LOWERCASE =
"abcdefghijklmnopqrstuvwxyz";

const NUMBERS =
"0123456789";

const SYMBOLS =
"!@#$%^&*()_+-={}[]<>?/|~";

const ALL_GROUPS = [

    UPPERCASE,

    LOWERCASE,

    NUMBERS,

    SYMBOLS

];

const SIMILAR =
"0OoIl1";

/* =============================
   LENGTH SLIDER
============================= */

lengthSlider.addEventListener("input", () => {

    lengthValue.textContent =
        lengthSlider.value;

});

/* =============================
   GENERATE PASSWORD
============================= */

generateBtn.addEventListener("click", generatePassword);

function generatePassword(){

    let pool = "";

    if(uppercase.checked)
        pool += UPPERCASE;

    if(lowercase.checked)
        pool += LOWERCASE;

    if(numbers.checked)
        pool += NUMBERS;

    if(symbols.checked)
        pool += SYMBOLS;

    if(pool.length===0){

        alert("Please select at least one character set.");

        return;

    }

    const password = createPassword(

        Number(lengthSlider.value),

        pool

    );

    generatedPassword.value = password;

    if(typeof passwordInput !== "undefined"){

        passwordInput.value = password;

        analyzePassword();

    }

}

/* =============================
   CREATE PASSWORD
============================= */

function createPassword(length, pool){

    let password = [];

    const groups = [];

    if(uppercase.checked)
        groups.push(UPPERCASE);

    if(lowercase.checked)
        groups.push(LOWERCASE);

    if(numbers.checked)
        groups.push(NUMBERS);

    if(symbols.checked)
        groups.push(SYMBOLS);

    // Remove similar characters if selected

    if(excludeSimilar.checked){

        for(let i=0;i<groups.length;i++){

            groups[i] = removeSimilarCharacters(groups[i]);

        }

        pool = removeSimilarCharacters(pool);

    }

    // Guarantee one character from every selected group

    groups.forEach(group=>{

        password.push(

            group[
                secureRandom(group.length)
            ]

        );

    });

    // Fill remaining length

    while(password.length < length){

        password.push(

            pool[
                secureRandom(pool.length)
            ]

        );

    }

    // Secure shuffle

    for(let i=password.length-1;i>0;i--){

        const j = secureRandom(i+1);

        [password[i],password[j]] =
        [password[j],password[i]];

    }

    return password.join("");

}

/* =============================
   SECURE RANDOM
============================= */

function secureRandom(max){

    const array =
        new Uint32Array(1);

    crypto.getRandomValues(array);

    return array[0] % max;

}

/* =============================
   REMOVE SIMILAR
============================= */

function removeSimilarCharacters(pool){

    return [...pool]

        .filter(character =>

            !SIMILAR.includes(character)

        )

        .join("");

}

/* =============================
   COPY PASSWORD
============================= */

copyBtn.addEventListener("click", async ()=>{

    if(generatedPassword.value==="")
        return;

    try{

        await navigator.clipboard.writeText(

            generatedPassword.value

        );

        const oldText = copyBtn.textContent;

        copyBtn.textContent = "Copied ✓";

        setTimeout(()=>{

            copyBtn.textContent = oldText;

        },1500);

    }

    catch(error){

        generatedPassword.select();

        document.execCommand("copy");

    }

});

/* =============================
   GENERATE ON PAGE LOAD
============================= */

//window.addEventListener("load",()=>{

    //generatePassword();

//});