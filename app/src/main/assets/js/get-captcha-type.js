/**
 * Determines the type of CAPTCHA present on the sign-in page.
 * 
 * @returns {'DEFAULT'|'GRECAPTCHA'}
 */
function getCaptchaType() {
    const response = { captcha_type: 'DEFAULT' };

    if ($('input[id="gResponse"]').length === 1) {
        response.captcha_type = 'GRECAPTCHA';
    }

    return response;
}
