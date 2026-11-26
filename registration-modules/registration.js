export function isNameValid(firstName) {
    return firstName !== "";
}

export function hasAt(email) {
    return email.includes("@");
}

export function isPasswordValid(password) {
    return password.length >= 8;
}

export function isAdult(age) {
    return age >= 18;
}

export function hasAcceptedTerms(acceptedTerms) {
    return acceptedTerms === true;
}


export function checkUser(user) {
    if (isNameValid(user.firstName) === false) {
        console.log(`"${user.firstName}": FAIL: first name is required`);
        return false;
    } else if (hasAt(user.email) === false) {
        console.log(`"${user.firstName}": FAIL: email must contain @`);
        return false;
    } else if (isPasswordValid(user.password) === false) {
        console.log(`"${user.firstName}": FAIL: password must be at least 8 characters long`);
        return false;
    } else if (isAdult(user.age) === false) {
        console.log(`"${user.firstName}": FAIL: user must be at least 18 years old`);
        return false;
    } else if (hasAcceptedTerms(user.acceptedTerms) === false) {
        console.log(`"${user.firstName}": FAIL: user must accept terms and conditions`);
        return false;
    } else {
        console.log(`"${user.firstName}": PASS: user can register`);
        return true;
    }
}