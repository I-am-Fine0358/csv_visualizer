document.addEventListener('DOMContentLoaded', () => {
    const csvFileInput = document.getElementById('csv-file');
    const chartTypeSelect = document.getElementById('chart-type');
    const xAxisSelect = document.getElementById('x-axis');
    const yAxisSelect = document.getElementById('y-axis');
    const chartTitleInput = document.getElementById('chart-title');
    const updateChartButton = document.getElementById('update-chart');
    const tableContainer = document.getElementById('csv-table');
    const chartContainer = document.getElementById('chart');

    let data = [];
    let headers = [];

    csvFileInput.addEventListener('change', handleFileUpload);
    updateChartButton.addEventListener('click', renderChart);

    function handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            Papa.parse(file, {
                header: true,
                dynamicTyping: true,
                complete: (results) => {
                    data = results.data;
                    headers = results.meta.fields;
                    populateTable(data, headers);
                    populateSelectors(headers);
                    renderChart();
                }
            });
        }
    }

    function populateTable(data, headers) {
        tableContainer.innerHTML = ''; // Clear previous table
        const table = document.createElement('table');
        const thead = document.createElement('thead');
        const tbody = document.createElement('tbody');
        const headerRow = document.createElement('tr');

        headers.forEach(header => {
            const th = document.createElement('th');
            th.textContent = header;
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        table.appendChild(thead);

        data.forEach(row => {
            const tr = document.createElement('tr');
            headers.forEach(header => {
                const td = document.createElement('td');
                td.textContent = row[header];
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
        tableContainer.appendChild(table);
    }

    function populateSelectors(headers) {
        xAxisSelect.innerHTML = '';
        yAxisSelect.innerHTML = '';
        headers.forEach(header => {
            const option1 = document.createElement('option');
            option1.value = header;
            option1.textContent = header;
            xAxisSelect.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = header;
            option2.textContent = header;
            yAxisSelect.appendChild(option2);
        });
    }

    function renderChart() {
        if (data.length === 0) return;

        const chartType = chartTypeSelect.value;
        const xColumn = xAxisSelect.value;
        const yColumn = yAxisSelect.value;
        const chartTitle = chartTitleInput.value || `${yColumn} vs. ${xColumn}`;

        const xValues = data.map(row => row[xColumn]);
        const yValues = data.map(row => row[yColumn]);

        const plotData = [{
            x: xValues,
            y: yValues,
            mode: chartType === 'line' ? 'lines+markers' : 'markers',
            type: chartType
        }];

        const layout = {
            title: chartTitle,
            xaxis: { title: xColumn },
            yaxis: { title: yColumn }
        };

        Plotly.newPlot(chartContainer, plotData, layout);
    }
});
