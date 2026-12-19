/**
 * Fetch the student's receipts.
 * 
 * @returns {{ receipts: { number: number; amount: number; date: string }[] }}
 */
function getReceipts() {
    const response = { receipts: [] };

    $.ajax({
        type: 'POST',
        url: 'p2p/getReceiptsApplno',
        data: {
            verifyMenu: true,
            winImage: $('#winImage').val(),
            authorizedID: $('#authorizedIDX').val(),
            _csrf: csrfValue,
            nocache: '@(new Date().getTime())'
        },
        async: false,
        success: function (res) {
            const doc = new DOMParser().parseFromString(res, 'text/html');
            const headings = doc.getElementsByTagName('tr')[0].getElementsByTagName('td');
            const cells = doc.getElementsByTagName('td');
            let receiptIndex, amountIndex, dateIndex;

            for (let i = 0; i < headings.length; ++i) {
                const heading = headings[i].innerText.toLowerCase();
                if (heading.includes('receipt')) {
                    receiptIndex = i + headings.length;
                } else if (heading.includes('date')) {
                    dateIndex = i + headings.length;
                } else if (heading.includes('amount')) {
                    amountIndex = i + headings.length;
                }
            }

            while (receiptIndex < cells.length && amountIndex < cells.length && dateIndex < cells.length) {
                response.receipts.push({
                    number: parseInt(cells[receiptIndex].innerText.trim()) || null,
                    amount: parseFloat(cells[amountIndex].innerText.trim()) || 0,
                    date: cells[dateIndex].innerText.trim()
                });

                receiptIndex += headings.length;
                amountIndex += headings.length;
                dateIndex += headings.length;
            }
        }
    });

    return response;
}
