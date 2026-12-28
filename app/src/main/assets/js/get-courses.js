/**
 * Fetches the student's registered courses.
 * 
 * @param {string} semesterId
 * @returns {{ courses: { code: string; title: string; type: 'lab'|'project'|'theory'; credits: number; slots: string[]; venue: string; faculty: string }[] }}
 */
function getCourses(semesterId) {
    const response = { courses: [] };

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

            if (!doc.getElementById('studentDetailsList')) {
                return;
            }

            const table = doc.getElementById('studentDetailsList').getElementsByTagName('table')[0];
            const headings = table.getElementsByTagName('th');
            let courseIndex, creditsIndex, slotVenueIndex, facultyIndex;

            for (let i = 0; i < headings.length; ++i) {
                const heading = headings[i].innerText.toLowerCase().trim();
                if (heading === 'course') {
                    courseIndex = i;
                } else if (heading === 'l t p j c') {
                    creditsIndex = i;
                } else if (heading.includes('slot')) {
                    slotVenueIndex = i;
                } else if (heading.includes('faculty')) {
                    facultyIndex = i;
                }
            }

            const cells = table.getElementsByTagName('td');
            const headingOffset = headings[0].innerText.toLowerCase().includes('invoice') ? -1 : 0;
            const cellOffset = cells[0].innerText.toLowerCase().includes('invoice') ? 1 : 0;
            const offset = headingOffset + cellOffset;

            while (courseIndex < cells.length && creditsIndex < cells.length && slotVenueIndex < cells.length && facultyIndex < cells.length) {
                const rawCourse = cells[courseIndex + offset].innerText.replace(/\\t/g, '').replace(/\\n/g, ' ');
                const rawCourseType = rawCourse.split('(').slice(-1)[0].toLowerCase();
                const rawCredits = cells[creditsIndex + offset].innerText.replace(/\\t/g, '').replace(/\\n/g, ' ').trim().split(' ');
                const rawSlotVenue = cells[slotVenueIndex + offset].innerText.replace(/\\t/g, '').replace(/\\n/g, '').split('-');
                const rawFaculty = cells[facultyIndex + offset].innerText.replace(/\\t/g, '').replace(/\\n/g, '').split('-');

                response.courses.push({
                    code: rawCourse.split('-')[0].trim(),
                    title: rawCourse.split('-').slice(1).join('-').split('(')[0].trim(),
                    type: (rawCourseType.includes('lab')) ? 'lab' : ((rawCourseType.includes('project')) ? 'project' : 'theory'),
                    credits: parseInt(rawCredits[rawCredits.length - 1]) || 0,
                    slots: rawSlotVenue[0].trim().split('+'),
                    venue: rawSlotVenue.slice(1, rawSlotVenue.length).join(' - ').trim(),
                    faculty: rawFaculty[0].trim()
                });

                courseIndex += headings.length + headingOffset;
                creditsIndex += headings.length + headingOffset;
                slotVenueIndex += headings.length + headingOffset;
                facultyIndex += headings.length + headingOffset;
            }
        }
    });

    return response;
}
