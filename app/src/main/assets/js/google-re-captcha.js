/**
 * Overrides the built-in Google reCaptcha validation function.
 * 
 * @param {string} token 
 */
function callBuiltValidation(token) {
    Android.signIn(token);
}

/**
 * Executes the Google reCaptcha validation function.
 */
function executeGoogleCaptcha() {
    const executeInterval = setInterval(function () {
        // using try instead of typeof grecaptcha !== 'undefined' because it always returns true for some reason
        try {
            grecaptcha.execute();
            clearInterval(executeInterval);
        } catch (err) { }
    }, 500);
}
