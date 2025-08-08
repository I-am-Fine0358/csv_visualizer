# CSV Data Visualizer

This is a simple, web-based CSV data visualizer designed for academic use. It allows you to upload a CSV file, view the data in a table, and generate various types of charts to visualize the data. The application is built with HTML, CSS, and JavaScript, and uses Plotly.js for charting and PapaParse for CSV parsing. It is fully client-side and can be easily deployed on GitHub Pages.

## Features

- **Upload CSV Files**: Easily upload CSV files from your local machine.
- **Data Table View**: View the parsed data in a clean, scrollable table.
- **Multiple Chart Types**: Generate scatter plots, line graphs, and bar charts.
- **Customizable Charts**: Customize the chart title and select columns for the X and Y axes.
- **GitHub Pages Ready**: The entire application is client-side, making it perfect for hosting on GitHub Pages.

## How to Use

1.  **Open the Application**: Open the `index.html` file in your web browser.
2.  **Upload a CSV File**: Click the "Upload CSV File" button and select a CSV file from your computer. A sample CSV file is included in the `data/` directory (`sample.csv`).
3.  **View Data**: The data from the CSV file will be displayed in the "Data" section.
4.  **Generate a Chart**:
    - Select the desired chart type from the "Chart Type" dropdown.
    - Choose the columns for the X and Y axes from their respective dropdowns.
    - (Optional) Enter a custom title for your chart.
    - Click the "Update Chart" button to generate the chart. The chart will be displayed in the "Chart" section.

## Deployment on GitHub Pages

Since this application is entirely client-side, you can easily deploy it to GitHub Pages.

1.  **Create a GitHub Repository**: Create a new repository on GitHub and upload the files (`index.html`, `style.css`, `script.js`, and the `data/` directory).
2.  **Enable GitHub Pages**:
    - In your repository, go to "Settings".
    - In the "Code and automation" section of the sidebar, click "Pages".
    - Under "Build and deployment", for "Source", select "Deploy from a branch".
    - For "Branch", select `main` (or `master`) and `/ (root)`.
    - Click "Save".
3.  **Access Your Site**: Your site will be available at `https://<your-username>.github.io/<your-repository-name>/`. It may take a few minutes for the site to be deployed.

## Libraries Used

-   [Plotly.js](https://plotly.com/javascript/): For creating interactive charts.
-   [PapaParse](https://www.papaparse.com/): For parsing CSV files in the browser.
- All libraries are included via CDN, so there are no local dependencies to install.
