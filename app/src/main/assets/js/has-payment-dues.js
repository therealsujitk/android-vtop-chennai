/**
 * Checks if the user has any due payments.
 * 
 * @returns {{ due_payments: boolean }}
 */
function hasPaymentDues() {
    const response = {};

    $.ajax({
        type: 'POST',
        url: 'p2p/Payments',
        data: {
            verifyMenu: true,
            winImage: $('#winImage').val(),
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue,
            nocache: '@(new Date().getTime())'
        },
        async: false,
        success: function (res) {
            response.due_payments = !res.toLowerCase().includes('no payment dues');
        }
    });

    return response;
}
