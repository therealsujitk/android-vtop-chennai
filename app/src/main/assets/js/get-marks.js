/**
 * Fetch the student's marks
 * 
 * @param {string} semesterId 
 * @returns {{ marks: { slot: string; course_type: string; title: string; score: number; max_score: number | null; weightage: number; max_weightage: number | null; average: number | null; status: string }[] }}
 */
function getMarks(semesterId) {
    const response = { marks: [] };

    $.ajax({
        type: 'POST',
        url: 'examinations/doStudentMarkView',
        data: {
            semesterSubId: semesterId,
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue
        },
        async: false,
        success: function (res) {
            if (res.toLowerCase().includes('no data found')) {
                return;
            }

            const doc = new DOMParser().parseFromString(res, 'text/html');
            const table = doc.getElementById('fixedTableContainer');
            const rows = table.getElementsByTagName('tr');
            const headings = rows[0].getElementsByTagName('td');
            let courseTypeIndex, slotIndex;

            for (let i = 0; i < headings.length; ++i) {
                const heading = headings[i].innerText.toLowerCase();

                if (heading.includes('course') && heading.includes('type')) {
                    courseTypeIndex = i;
                } else if (heading.includes('slot')) {
                    slotIndex = i;
                }
            }

            for (let i = 1; i < rows.length; ++i) {
                const rawCourseType = rows[i].getElementsByTagName('td')[courseTypeIndex].innerText.trim().toLowerCase();
                const courseType = (rawCourseType.includes('lab')) ? 'lab' : ((rawCourseType.includes('project')) ? 'project' : 'theory');
                const slot = rows[i++].getElementsByTagName('td')[slotIndex].innerText.split('+')[0].trim();
                const innerTable = rows[i].getElementsByTagName('table')[0];
                const innerRows = innerTable.getElementsByTagName('tr');
                const innerHeadings = innerRows[0].getElementsByTagName('td');
                let titleIndex, scoreIndex, maxScoreIndex, weightageIndex, maxWeightageIndex, averageIndex, statusIndex;

                for (let j = 0; j < innerHeadings.length; ++j) {
                    const innerHeading = innerHeadings[j].innerText.toLowerCase();

                    if (innerHeading.includes('title')) {
                        titleIndex = j + innerHeadings.length;
                    } else if (innerHeading.includes('max')) {
                        maxScoreIndex = j + innerHeadings.length;
                    } else if (innerHeading.includes('%')) {
                        maxWeightageIndex = j + innerHeadings.length;
                    } else if (innerHeading.includes('status')) {
                        statusIndex = j + innerHeadings.length;
                    } else if (innerHeading.includes('scored')) {
                        scoreIndex = j + innerHeadings.length;
                    } else if (innerHeading.includes('weightage') && innerHeading.includes('mark')) {
                        weightageIndex = j + innerHeadings.length;
                    } else if (innerHeading.includes('average')) {
                        averageIndex = j + innerHeadings.length;
                    }
                }

                const innerCells = innerTable.getElementsByTagName('td');

                while (titleIndex < innerCells.length && scoreIndex < innerCells.length && maxScoreIndex < innerCells.length && weightageIndex < innerCells.length && maxWeightageIndex < innerCells.length && averageIndex < innerCells.length && statusIndex < innerCells.length) {
                    response.marks.push({
                        slot: slot,
                        course_type: courseType,
                        title: innerCells[titleIndex].innerText.trim(),
                        score: parseFloat(innerCells[scoreIndex].innerText) || 0,
                        max_score: parseFloat(innerCells[maxScoreIndex].innerText) || null,
                        weightage: parseFloat(innerCells[weightageIndex].innerText) || 0,
                        max_weightage: parseFloat(innerCells[maxWeightageIndex].innerText) || null,
                        average: parseFloat(innerCells[averageIndex].innerText) || null,
                        status: innerCells[statusIndex].innerText.trim()
                    });

                    titleIndex += innerHeadings.length;
                    scoreIndex += innerHeadings.length;
                    maxScoreIndex += innerHeadings.length;
                    weightageIndex += innerHeadings.length;
                    maxWeightageIndex += innerHeadings.length;
                    averageIndex += innerHeadings.length;
                    statusIndex += innerHeadings.length;
                }

                i += innerRows.length;
            }
        }
    });

    return response;
}
