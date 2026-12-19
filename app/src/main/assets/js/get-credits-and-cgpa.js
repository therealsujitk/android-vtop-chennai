/**
 * Fetches the student's CGPA and total credits.
 * 
 * @returns {{ cgpa: number; total_credits: number }}
 */
function getCreditsAndCGPA() {
    const response = {};

    $.ajax({
        type: 'POST',
        url: 'examinations/examGradeView/StudentGradeHistory',
        data: {
            verifyMenu: true,
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue,
            nocache: '@(new Date().getTime())'
        },
        async: false,
        success: function (res) {
            const doc = new DOMParser().parseFromString(res, 'text/html');
            const tables = doc.getElementsByTagName('table');

            for (let i = tables.length - 1; i >= 0; --i) {
                const headings = tables[i].getElementsByTagName('tr')[0].getElementsByTagName('td');
                if (headings[0].innerText.toLowerCase().includes('credits')) {
                    let creditsIndex, cgpaIndex;
                    for (let j = 0; j < headings.length; ++j) {
                        const heading = headings[j].innerText.toLowerCase();

                        if (heading.includes('earned')) {
                            creditsIndex = j + headings.length;
                        } else if (heading.includes('cgpa')) {
                            cgpaIndex = j + headings.length;
                        }
                    }

                    const cells = tables[i].getElementsByTagName('td');
                    response.cgpa = parseFloat(cells[cgpaIndex].innerText) || 0;
                    response.total_credits = parseFloat(cells[creditsIndex].innerText) || 0;
                    break;
                }
            }
        }
    });

    return response;
}
