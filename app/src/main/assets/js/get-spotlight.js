/**
 * Get the announcements from VTOP.
 * 
 * @returns {{ spotlight: { category: string; announcement: string; link: string | null; }[] }}
 */
function getSpotlight() {
    const response = { spotlight: [] };

    $.ajax({
        type: 'POST',
        url: 'home',
        data: {
            _csrf: csrfValue,
            authorizedID: $('#authorizedIDX').val(),
            x: ''
        },
        async: false,
        success: function (res) {
            const doc = new DOMParser().parseFromString(res, 'text/html');

            if (!doc.getElementsByClassName('box-info')) {
                return;
            }

            const sheets = doc.getElementsByClassName('offcanvas');

            for (let i = 0; i < sheets.length; ++i) {
                const header = sheets[i].getElementsByClassName('offcanvas-header')[0];
                const title = header.getElementsByTagName('span')[0];

                if (title === undefined) {
                    continue;
                }

                const category = title.textContent;
                const announcements = sheets[i].getElementsByClassName('offcanvas-body')[0].getElementsByTagName('li');

                for (let j = 0; j < announcements.length; ++j) {
                    const spotlightItem = {};
                    spotlightItem.category = category;
                    spotlightItem.announcement = announcements[j].textContent.replace(/\t/g, '').replace(/\n/g, ' ').trim();

                    if (announcements[j].getElementsByTagName('a').length === 0) {
                        spotlightItem.link = null;
                    } else {
                        const link = announcements[j].getElementsByTagName('a')[0];

                        if (link.getAttribute('onclick')) {
                            spotlightItem.link = link.getAttribute('onclick').split('\'')[1];
                        } else {
                            spotlightItem.link = link.href;
                        }
                    }

                    response.spotlight.push(spotlightItem);
                }
            }
        }
    });

    return response;
}
