/**
 * Fetches the student's name.
 * 
 * @returns {{ name: string }}
 */
function getName() {
    const response = {};

    $.ajax({
        type: 'POST',
        url: 'studentsRecord/StudentProfileAllView',
        data: {
            verifyMenu: true,
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue,
            nocache: '@(new Date().getTime())'
        },
        async: false,
        success: function (res) {
            if (res.toLowerCase().includes('personal information')) {
                const doc = new DOMParser().parseFromString(res, 'text/html');
                const cells = doc.getElementsByTagName('td');

                for (let i = 0; i < cells.length; ++i) {
                    const key = cells[i].innerText.toLowerCase();

                    if (key.includes('student') && key.includes('name')) {
                        response.name = cells[++i].innerHTML.trim();
                        break;
                    }
                }
            }
        }
    });

    return response;
}
