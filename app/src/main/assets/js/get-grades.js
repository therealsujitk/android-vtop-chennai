/**
 * Fetch the student's grades
 * 
 * @param {string} semesterId
 * @returns {{ grades: { course_code: string; grade: string }[]; gpa: string | null }}
 */
function getGrades(semesterId) {
    const response = { grades: [], gpa: null };

    $.ajax({
        type: 'POST',
        url: 'examinations/examGradeView/doStudentGradeView',
        data: {
            semesterSubId: semesterId,
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue
        },
        async: false,
        success: function (res) {
            if (res.toLowerCase().includes('no records')) {
                return;
            }

            const doc = new DOMParser().parseFromString(res, 'text/html');
            const table = doc.getElementsByTagName('table')[0];
            const headings = table.getElementsByTagName('th');
            let courseCodeIndex, gradeIndex, creditsIndex, creditsSpan;

            for (let i = 0; i < headings.length; ++i) {
                const heading = headings[i].innerText.toLowerCase();
                if (heading.includes('code')) {
                    courseCodeIndex = i;
                } else if (heading.includes('credits')) {
                    creditsIndex = i;
                    creditsSpan = headings[i].colSpan;
                } else if (heading.includes('grade')) {
                    gradeIndex = i;
                }
            }

            if (courseCodeIndex > creditsIndex) {
                courseCodeIndex += creditsSpan - 1;
            }

            if (gradeIndex > creditsIndex) {
                gradeIndex += creditsSpan - 1;
            }

            const cells = table.getElementsByTagName('td');

            while (courseCodeIndex < cells.length && gradeIndex < cells.length) {
                response.grades.push({
                    course_code: cells[courseCodeIndex].innerText.trim(),
                    grade: cells[gradeIndex].innerText.trim()
                });

                courseCodeIndex += headings.length - 1;
                gradeIndex += headings.length - 1;
            }

            response.gpa = cells[cells.length - 1].innerText.split(':')[1].trim();
        }
    });

    return response;
}
