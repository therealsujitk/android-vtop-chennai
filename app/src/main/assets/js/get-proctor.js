/**
 * Get the student's proctor details.
 *
 * @returns {{ proctor: { key: string | null; value: string | null }[] }}
 */
function getProctor() {
    const response = { proctor: [] };

    $.ajax({
        type: 'POST',
        url: 'proctor/viewProctorDetails',
        data: {
            verifyMenu: true,
            winImage: $('#winImage').val(),
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue,
            nocache: '@(new Date().getTime())'
        },
        async: false,
        success: function (res) {
            const doc = new DOMParser().parseFromString(res, 'text/html');
            const cells = doc.getElementById('showDetails').getElementsByTagName('td');

            for (let i = 0; i < cells.length; ++i) {
                if (cells[i].innerHTML.includes('img')) {
                    continue;
                }

                response.proctor.push({
                    key: cells[i].innerText.trim() || null,
                    value: cells[++i].innerText.trim() || null
                });
            }
        }
    });

    return response;
}
