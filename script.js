const passwordInput = document.querySelector("#password");
const lengthSlider = document.querySelector("#length");
const lengthDisplay = document.querySelector("#length-value");
const upperCaseCheckBox = document.querySelector("#uppercase");
const lowerCasecheckBox = document.querySelector("#lowercase");
const numberCheckBox = document.querySelector("#numbers");
const symbolCheckBox = document.querySelector("#symbols");
const generateBtn = document.querySelector("#submit-btn");
const copyBtn = document.querySelector("#copy-btn");
const strengthBar = document.querySelector("#progress-bar");
const strengthLabel = document.querySelector(".strength-label");
const strengthPercent = document.querySelector(".progress-value");




const upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()_+{}[]|':?></,.-=";


lengthSlider.addEventListener("input", function () {
    lengthDisplay.innerText = lengthSlider.value;
});

//passowrd generate mechanism
generateBtn.addEventListener("click", makePassword);

function makePassword() {
    const length = lengthSlider.value;
    const includeUpperCase = upperCaseCheckBox.checked;
    const includeLowerCase = lowerCasecheckBox.checked;
    const includeNumbers = numberCheckBox.checked;
    const includeSymbol = symbolCheckBox.checked;

    if (!includeUpperCase && !includeLowerCase && !includeNumbers && !includeSymbol) {
        Swal.fire({
            title: '<span style="font-size: 24px;"></span>',
            html: '<p style="font-size: 16px;">Please select at least one checkbox!</p>',
            icon: 'info',

        });
        return;

    } else {
        const newPassword = createRandomPassword(length, includeUpperCase, includeLowerCase, includeNumbers, includeSymbol);
        passwordInput.value = newPassword;
        updateStrenghtMeter(newPassword);
    }
}
// Create password
function createRandomPassword(length, includeUpperCase, includeLowerCase, includeNumbers, includeSymbol) {
    let allCharacters = "";

    if (includeUpperCase) allCharacters += upperCaseLetters;
    if (includeLowerCase) allCharacters += lowerCaseLetters;
    if (includeNumbers) allCharacters += numberCharacters;
    if (includeSymbol) allCharacters += symbolCharacters;

    let password = "";
    const allCharLength = allCharacters.length;
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allCharLength);
        password += allCharacters[randomIndex];
    }
    return password;

}



// copy mechanism

copyBtn.addEventListener("click", copyContent);
function copyContent() {
    const generatedPassword = passwordInput.value;

    if (generatedPassword == "") {
        passwordInput.placeholder = "Please generate the password first..";
        return;
    } else {
        navigator.clipboard.writeText(generatedPassword)
            .then(() => { updateIcon() })
            .catch((err) => { console.error(err) });

    }
}
function updateIcon() {
    copyBtn.className = "fa-solid fa-check";
    copyBtn.style.color = "#0557199c";
    setTimeout(() => {
        copyBtn.className = "fa-solid fa-copy";
        copyBtn.style.color = "#2b5876";
    }, 1000);

}

//strenght meter
function updateStrenghtMeter(password) {
    const passLength = password.length;


    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[!@#$%^&*()_+{}[\]|':?></,.\-=]/.test(password);

    let strengthScore = 0;

    
    if (hasUpperCase) strengthScore += 20;
    if (hasLowerCase) strengthScore += 20;
    if (hasNumber) strengthScore += 20;
    if (hasSymbol) strengthScore += 20;
    if (passLength >= 8) strengthScore += 20;

    let strenghtLabelText = "";
    let barColor = "";
    strengthBar.style.width = `${strengthScore}%`;
    if (passLength < 6) {
        Swal.fire({
            title: '<span style="font-size: 24px;"></span>',
            html: '<p style="font-size: 16px;">Password should be at least 6 characters</p>',
            icon: 'info',

        });
        passwordInput.value = "";
    } else {
        if (strengthScore <= 40) {
            //weak color
            barColor = "#fc8181";
            strenghtLabelText = "Weak";
        } else if (strengthScore <= 60) {
            barColor = "#fbd38d";
            strenghtLabelText = "Medium";
        } else {
            if (strengthScore == 100) {
                barColor = "rgb(19, 124, 24)";
                strenghtLabelText = "Very strong";
            } else {
                barColor = "#68d391";
                strenghtLabelText = "strong";
            }

        }
    }
    strengthBar.style.background = barColor;
    strengthLabel.textContent = strenghtLabelText;
    strengthPercent.textContent = `${strengthScore}%`;



}
















