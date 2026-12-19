/**
 * Retrieves the captcha image source from the DOM.
 *
 * @returns {{ captcha: string }} An object containing the captcha base 64 image.
 */
function getCaptchaImage() {
  return { captcha: $('#captchaBlock img').get(0).src };
}
