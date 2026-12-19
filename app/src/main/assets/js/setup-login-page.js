/**
 * Running this function is required before navigating to the login page.
 * 
 * @returns {{ success: boolean }}
 */
function setupLoginPage() {
    const response = { success: false };

    $.ajax({
        type: 'POST',
        url: '/vtop/prelogin/setup',
        data: $('#stdForm').serialize(),
        async: false,
        success: function (res) {
            response.success = true;
        }
    });

    return response;
}
