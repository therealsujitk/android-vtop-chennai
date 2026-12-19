/**
 * Fetch the student's timetable
 * 
 * @param {string} semesterId 
 * @returns {{ lab: { start_time: string; end_time: string; [day: string]: string }[]; theory: { start_time: string; end_time: string; [day: string]: string }[] }}
 */
function getTimetable(semesterId) {
    const response = { lab: [], theory: [] };

    $.ajax({
        type: 'POST',
        url: 'processViewTimeTable',
        data: {
            _csrf: csrfValue,
            semesterSubId: semesterId,
            authorizedID: $('#authorizedIDX').val()
        },
        async: false,
        success: function (res) {
            const doc = new DOMParser().parseFromString(res, 'text/html');
            const spans = doc.getElementById('getStudentDetails').getElementsByTagName('span');

            if (spans[0].innerText.toLowerCase().includes('no record(s) found')) {
                return;
            }

            const cells = doc.getElementById('timeTableStyle').getElementsByTagName('td');
            let key, type;

            for (let i = 0, j = 0; i < cells.length; ++i) {
                const content = cells[i].innerText.toUpperCase();

                if (content.includes('THEORY')) {
                    type = 'theory';
                    j = 0;
                    continue;
                } else if (content.includes('LAB')) {
                    type = 'lab';
                    j = 0;
                    continue;
                } else if (content.includes('START')) {
                    key = 'start';
                    continue;
                } else if (content.includes('END')) {
                    key = 'end';
                    continue;
                } else if (content.includes('SUN')) {
                    key = 'sunday';
                    continue;
                } else if (content.includes('MON')) {
                    key = 'monday';
                    continue;
                } else if (content.includes('TUE')) {
                    key = 'tuesday';
                    continue;
                } else if (content.includes('WED')) {
                    key = 'wednesday';
                    continue;
                } else if (content.includes('THU')) {
                    key = 'thursday';
                    continue;
                } else if (content.includes('FRI')) {
                    key = 'friday';
                    continue;
                } else if (content.includes('SAT')) {
                    key = 'saturday';
                    continue;
                } else if (content.includes('LUNCH')) {
                    continue;
                }

                if (key === 'start') {
                    response[type].push({ start_time: content.trim() });
                } else if (key === 'end') {
                    response[type][j++].end_time = content.trim();
                } else if (content.split('-').length > 1) {
                    response[type][j++][key] = content.split('-')[0].trim();
                } else {
                    response[type][j++][key] = null;
                }
            }
        }
    });

    return response;
}
