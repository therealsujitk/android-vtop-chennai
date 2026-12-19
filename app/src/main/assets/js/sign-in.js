/**
 * Signs in the user with the provided credentials.
 * 
 * @param {string} username 
 * @param {string} password 
 * @param {string} captcha 
 * @returns {{ authorised: boolean, error_message: string|null, error_code: number }}
 */
function signIn(username, password, captcha) {
    // Clear any existing intervals to avoid multiple executions
    if (typeof captchaInterval !== 'undefined') clearInterval(captchaInterval);
    if (typeof executeInterval !== 'undefined') clearInterval(executeInterval);

    $('#vtopLoginForm [name="username"]').val(username);
    $('#vtopLoginForm [name="password"]').val(password);
    $('#vtopLoginForm [name="captchaStr"]').val(captcha);
    $('#vtopLoginForm [name="gResponse"]').val(captcha);

    const response = { authorised: false, error_message: null, error_code: 0 };

    $.ajax({
        type: 'POST',
        url: '/vtop/login',
        data: $('#vtopLoginForm').serialize(),
        async: false,
        success: function (res) {
            if (res.search('___INTERNAL___RESPONSE___') !== -1) {
                return;
            }

            $('#page_outline').html(res);

            if (res.includes('authorizedIDX')) {
                response.authorised = true;
                return;
            }

            const pageContent = res.toLowerCase();
            const invalidCaptchaRegex = new RegExp(/invalid\s*captcha/);
            const invalidCredentialsRegex = new RegExp(/invalid\s*(user\s*name|login\s*id|user\s*id)\s*\/\s*password/);
            const accountLockedRegex = new RegExp(/account\s*is\s*locked/);
            const maxFailAttemptsRegex = new RegExp(/maximum\s*fail\s*attempts\s*reached/);

            if (invalidCaptchaRegex.test(pageContent)) {
                response.error_message = 'Invalid Captcha';
                response.error_code = 1;
            } else if (invalidCredentialsRegex.test(pageContent)) {
                response.error_message = 'Invalid Username / Password';
                response.error_code = 2;
            } else if (accountLockedRegex.test(pageContent)) {
                response.error_message = 'Your Account is Locked';
                response.error_code = 3;
            } else if (maxFailAttemptsRegex.test(pageContent)) {
                response.error_message = 'Maximum login attempts reached, open VTOP in your browser to reset your password';
                response.error_code = 4;
            } else {
                response.error_message = 'Unknown error';
                response.error_code = 5;
            }
        }
    });

    return response;
}
