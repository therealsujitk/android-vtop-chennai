/**
 * Get the student's attendance for all courses.
 * 
 * @param {string} semesterId 
 * @returns {{ attendance: { slot: string; course_type: string; attended: number; total: number; percentage: number }[] }}
 */
function getAttendance(semesterId) {
    const response = { attendance: [] };

    $.ajax({
        type: 'POST',
        url: 'processViewStudentAttendance',
        data: {
            _csrf: csrfValue,
            semesterSubId: semesterId,
            authorizedID: $('#authorizedIDX').val()
        },
        async: false,
        success: function (res) {
            const doc = new DOMParser().parseFromString(res, 'text/html');
            const table = doc.getElementById('getStudentDetails');
            const headerRow = table.querySelector('thead tr');
            const headings = headerRow === null ? table.getElementsByTagName('th') : headerRow.querySelectorAll('th, td');
            let courseTypeIndex, courseDetailIndex, classDetailIndex, slotIndex, attendedIndex, totalIndex, percentageIndex;

            for (let i = 0; i < headings.length; ++i) {
                const heading = headings[i].innerText.toLowerCase();

                if (heading.includes('course') && heading.includes('type')) {
                    courseTypeIndex = i;
                } else if (heading.includes('course') && heading.includes('detail')) {
                    courseDetailIndex = i;
                } else if (heading.includes('class') && heading.includes('detail')) {
                    classDetailIndex = i;
                } else if (heading.includes('slot')) {
                    slotIndex = i;
                } else if (heading.includes('attended')) {
                    attendedIndex = i;
                } else if (heading.includes('total')) {
                    totalIndex = i;
                } else if (heading.includes('percentage')) {
                    percentageIndex = i;
                }
            }

            const hasCourseType = courseTypeIndex !== undefined || courseDetailIndex !== undefined;
            const hasSlot = slotIndex !== undefined || classDetailIndex !== undefined;

            if (!hasCourseType || !hasSlot || attendedIndex === undefined || totalIndex === undefined || percentageIndex === undefined) {
                response.error_code = 2;
                return;
            }

            const rows = table.querySelectorAll('tbody tr');

            for (let r = 0; r < rows.length; ++r) {
                const cells = rows[r].getElementsByTagName('td');

                if (cells.length < headings.length) {
                    continue;
                }

                const attendanceObject = {};

                if (courseTypeIndex !== undefined) {
                    attendanceObject.course_type = cells[courseTypeIndex].innerText.trim();
                } else {
                    const courseParts = cells[courseDetailIndex].innerText.trim().split('-');
                    attendanceObject.course_type = courseParts[courseParts.length - 1].trim();
                }

                if (slotIndex !== undefined) {
                    attendanceObject.slot = cells[slotIndex].innerText.trim().split('+')[0].trim();
                } else {
                    const classParts = cells[classDetailIndex].innerText.trim().split('-');
                    attendanceObject.slot = classParts.length > 1 ? classParts[1].trim().split('+')[0].trim() : '';
                }

                attendanceObject.attended = parseInt(cells[attendedIndex].innerText.trim()) || 0;
                attendanceObject.total = parseInt(cells[totalIndex].innerText.trim()) || 0;
                attendanceObject.percentage = parseInt(cells[percentageIndex].innerText.trim()) || 0;
                response.attendance.push(attendanceObject);
            }
        }
    });

    return response;
}
