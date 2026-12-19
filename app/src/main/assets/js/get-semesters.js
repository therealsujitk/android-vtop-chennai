/**
 * Retrieves the list of semesters available for the student from the timetable page.
 * 
 * @returns {{ semesters: { name: string; id: string }[] }}
 */
function getSemesters() {
    const response = {};

    $.ajax({
        type: 'POST',
        url: 'academics/common/StudentTimeTableChn',
        data: {
            verifyMenu: true,
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue,
            nocache: '@(new Date().getTime())'
        },
        async: false,
        success: function (res) {
            if (res.toLowerCase().includes('not authorized')) {
                response.error_code = 1; response.error_message = 'Unauthorised user agent';
            } else if (res.toLowerCase().includes('time table')) {
                const doc = new DOMParser().parseFromString(res, 'text/html');
                const options = doc.getElementById('semesterSubId').getElementsByTagName('option');
                const semesters = [];

                for (let i = 0; i < options.length; ++i) {
                    if (!options[i].value) {
                        continue;
                    }

                    semesters.push({ name: options[i].innerText, id: options[i].value });
                }

                response.semesters = semesters;
            }
        }
    });

    return response;
}