/**
 * Fetch the student's exam schedule
 * 
 * @param {string} semesterId 
 * @returns {{ [title: string]: { slot: string; date: string | null; start_time: string | null; end_time: string | null; venue: string | null; seat_location: string | null; seat_number: number | null } }}
 */
function getExamSchedule(semesterId) {
    const response = {};

    $.ajax({
        type: 'POST',
        url: 'examinations/doSearchExamScheduleForStudent',
        data: {
            semesterSubId: semesterId,
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue
        },
        async: false,
        success: function (res) {
            if (res.toLowerCase().includes('not found')) {
                return;
            }

            const doc = new DOMParser().parseFromString(res, 'text/html');
            const columns = doc.getElementsByTagName('tr')[0].getElementsByTagName('td');
            let slotIndex, dateIndex, timingIndex, venueIndex, locationIndex, numberIndex;

            for (let i = 0; i < columns.length; ++i) {
                const heading = columns[i].innerText.toLowerCase();

                if (heading.includes('slot')) {
                    slotIndex = i;
                } else if (heading.includes('date')) {
                    dateIndex = i;
                } else if (heading.includes('exam') && heading.includes('time')) {
                    timingIndex = i;
                } else if (heading.includes('venue')) {
                    venueIndex = i;
                } else if (heading.includes('location')) {
                    locationIndex = i;
                } else if (heading.includes('seat') && heading.includes('no.')) {
                    numberIndex = i;
                }
            }

            let examTitle = '', exam = {}, cells = doc.getElementsByTagName('td');

            for (let i = columns.length; i < cells.length; ++i) {

                if (cells[i].colSpan > 1) {
                    examTitle = cells[i].innerText.trim();
                    response[examTitle] = [];
                    continue;
                }

                const index = (i - Object.keys(response).length) % columns.length;

                if (index === slotIndex) {
                    exam.slot = cells[i].innerText.trim().split('+')[0];
                } else if (index === dateIndex) {
                    var date = cells[i].innerText.trim().toUpperCase();
                    exam.date = date === '' ? null : date;
                } else if (index === timingIndex) {
                    var timings = cells[i].innerText.trim().split('-');
                    if (timings.length === 2) {
                        exam.start_time = timings[0].trim();
                        exam.end_time = timings[1].trim();
                    } else {
                        exam.start_time = null;
                        exam.end_time = null;
                    }
                } else if (index === venueIndex) {
                    var venue = cells[i].innerText.trim();
                    exam.venue = venue.replace(/-/g, '') === '' ? null : venue;
                } else if (index === locationIndex) {
                    var location = cells[i].innerText.trim();
                    exam.seat_location = location.replace(/-/g, '') === '' ? null : location;
                } else if (index === numberIndex) {
                    var number = cells[i].innerText.trim();
                    exam.seat_number = number.replace(/-/g, '') === '' ? null : parseInt(number);
                }

                if (Object.keys(exam).length === 7) {
                    response[examTitle].push(exam);
                    exam = {};
                }
            }
        }
    });

    return response;
}
