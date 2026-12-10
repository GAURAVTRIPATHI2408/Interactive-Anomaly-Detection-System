# Interactive Anomaly Detection System

Ye project Python Flask aur Isolation Forest Machine Learning algorithm ka use karke CSV data mein unusual records (anomalies) detect karta hai.

## Features
- CSV upload
- Contamination aur number of estimators set karna
- Isolation Forest anomaly detection
- Total, Normal, Anomaly aur Anomaly Rate cards
- Plotly interactive scatter graph
- Results table
- Results ko CSV mein download karna
- Sample CSV download karna

## 1. Project open karein
ZIP extract karein. VS Code mein `Interactive_Anomaly_Detection_System` folder open karein.

## 2. Python check karein
VS Code terminal kholein: **Terminal > New Terminal**

```bash
python --version
```

Agar Python command kaam na kare, Windows par `py --version` try karein.

## 3. Virtual environment banayein (recommended)

Windows PowerShell:
```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
```

Agar activation policy error aaye, ye command chalayein:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

Agar `py` available nahi, `python -m venv venv` use karein.

## 4. Libraries install karein
```bash
python -m pip install -r requirements.txt
```

## 5. Application run karein
```bash
python app.py
```

Terminal mein local address dikhega:
`http://127.0.0.1:5000`

Ctrl + click karke ya browser mein ye address open karein.

## 6. Test kaise karein
1. Dashboard par **Download sample CSV** click karein.
2. Download hui `sample_anomaly_data.csv` file ko dashboard ke CSV upload box mein select karein.
3. Contamination `0.05` aur estimators `200` rehne dein.
4. **Run anomaly detection** click karein.
5. Summary cards, graph aur table dekhein.
6. **Download results CSV** se output save karein.

Sample data 200 normal aur 10 generated unusual records se banaya gaya hai. Model ka output contamination aur data ke hisaab se badal sakta hai; exact anomaly count guaranteed nahi hai.

## Project structure
```text
Interactive_Anomaly_Detection_System/
│
├── app.py
├── requirements.txt
├── README_HINGLISH.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## Important
- Ye local educational/demo project hai. `python app.py` chalne par app aapke computer par local address se open hota hai.
- Public internet par deploy karne se pehle authentication, HTTPS, upload validation, rate limiting aur production WSGI server add karein.
- CSV mein kam se kam 5 rows aur ek numeric column hona chahiye. Numeric columns mein missing ya infinite values nahi honi chahiye.
- Plotly graph CDN se load hota hai, isliye graph ke liye internet connection chahiye.
