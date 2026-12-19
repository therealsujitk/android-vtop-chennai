/**
 * Determines the current page.
 * 
 * @returns {'LANDING'|'HOME'|'LOGIN'|'BODY_NOT_READY'}
 */
function getCurrentPage() {
    const response = { page_type: 'LANDING' };

    if (document.body === null) {
        response.page_type = 'BODY_NOT_READY';
    } else if ($('input[id="authorizedIDX"]').length === 1) {
        response.page_type = 'HOME';
    } else if ($('form[id="vtopLoginForm"]').length === 1) {
        response.page_type = 'LOGIN';
    }

    return response;
}
