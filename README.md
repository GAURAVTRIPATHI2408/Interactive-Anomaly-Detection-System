🔍 Interactive Anomaly Detection System

An interactive Machine Learning web application that detects abnormal and unusual records in CSV datasets using the Isolation Forest Algorithm.

The system provides an easy-to-use web interface where users can upload datasets, configure detection parameters, analyze data, visualize anomalies, and download analysis results.

🚀 Live Demo

👉 "Click Here to Open Live Application" (https://interactive-anomaly-detection-system-rqtv.onrender.com/)

📌 Project Overview

The Interactive Anomaly Detection System is designed to identify unusual patterns and anomalies in datasets using an unsupervised machine learning approach.

It uses the Isolation Forest algorithm to classify records as Normal or Anomaly.

Users can upload CSV files and perform analysis through an interactive dashboard.

✨ Key Features

- CSV Dataset Upload
- Machine Learning-Based Anomaly Detection
- Isolation Forest Algorithm
- Adjustable Contamination Parameter
- Adjustable Number of Estimators
- Total Records Calculation
- Normal Records Detection
- Anomaly Records Detection
- Anomaly Rate Calculation
- Interactive Data Visualization using Plotly
- Results Table
- Download Analysis Results as CSV
- Responsive Web Interface
- Cloud Deployment

🛠️ Technologies Used

Technology| Purpose
Python| Backend Programming
Flask| Web Framework
Pandas| Data Processing
NumPy| Numerical Computation
Scikit-learn| Machine Learning
Isolation Forest| Anomaly Detection
HTML5| Web Structure
CSS3| User Interface Design
JavaScript| Frontend Functionality
Plotly| Interactive Visualization
Render| Cloud Deployment

📂 Project Structure

Interactive-Anomaly-Detection-System/
│
├── app.py
├── requirements.txt
├── README.md
├── sample_anomaly_data.csv
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── app.js

⚙️ Installation and Setup

1. Clone the Repository

git clone https://github.com/YOUR-USERNAME/Interactive-Anomaly-Detection-System.git

2. Open Project Folder

cd Interactive-Anomaly-Detection-System

3. Install Dependencies

python -m pip install -r requirements.txt

4. Run the Application

python app.py

5. Open in Browser

http://127.0.0.1:5000

🧠 Machine Learning Algorithm

Isolation Forest

Isolation Forest is an unsupervised machine learning algorithm used for anomaly detection.

It identifies unusual data points by isolating observations through random feature selection and splitting.

Anomalies are generally easier to isolate than normal observations.

Parameters

Contamination: Controls the expected proportion of anomalies in the dataset.

Number of Estimators: Determines the number of isolation trees used by the algorithm.

📊 Sample Analysis Results

The following results were obtained during project testing using the sample dataset.

Metric| Result
Total Records| 210
Normal Records| 199
Anomaly Records| 11
Anomaly Rate| 5.24%

Results may vary depending on the dataset and selected model parameters.

🔍 How to Use

1. Open the web application.
2. Upload a CSV dataset.
3. Select the contamination value.
4. Set the number of estimators.
5. Click the Analyze button.
6. View the detection summary.
7. Explore the interactive graph.
8. Check normal and anomalous records in the results table.
9. Download the analyzed CSV file.

☁️ Cloud Deployment

The application is deployed using Render and connected to GitHub.

Deployment Platform: Render

Repository Platform: GitHub

Live Application: "Open Website" (https://interactive-anomaly-detection-system-rqtv.onrender.com/)

🎯 Applications

- Financial Fraud Detection
- Network Intrusion Detection
- Healthcare Data Analysis
- Industrial Fault Detection
- Unusual Transaction Detection
- Data Quality Monitoring

🔮 Future Scope

- Anomaly Score Visualization
- PDF Report Generation
- Detection History
- Multiple Machine Learning Algorithms
- Real-Time Anomaly Monitoring
- Advanced Data Analytics

👨‍💻 Project Information

Project Name: Interactive Anomaly Detection System

Domain: Machine Learning and Data Science

Algorithm: Isolation Forest

Backend: Python Flask

Deployment: Render
