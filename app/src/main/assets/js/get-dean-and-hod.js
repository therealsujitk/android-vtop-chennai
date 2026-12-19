/**
 * Get the student's dean and HOD details.
 * 
 * @returns {{ [title: string]: { key: string | null; value: string | null }[] }}
 */
function getDeanAndHOD() {
    const response = {};

    $.ajax({
        type: 'POST',
        url: 'hrms/viewHodDeanDetails',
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
            const tables = doc.getElementsByTagName('table');
            const headings = doc.getElementsByTagName('h3');

            for (let i = 0; i < tables.length; ++i) {
                const heading = headings[i].innerText.toLowerCase().trim();
                const cells = tables[i].getElementsByTagName('td');
                response[heading] = [];

                for (let j = 0; j < cells.length; ++j) {
                    if (cells[j].innerHTML.includes('img')) {
                        continue;
                    }

                    response[heading].push({
                        key: cells[j].innerText.trim() || null,
                        value: cells[++j].innerText.trim() || null
                    });
                }
            }
        }
    });

    return response;
}
