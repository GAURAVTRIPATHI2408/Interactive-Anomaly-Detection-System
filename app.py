from flask import Flask, render_template, request, jsonify, make_response
from sklearn.ensemble import IsolationForest
import pandas as pd
import numpy as np
import io
import csv

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16 MB upload limit

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    if "file" not in request.files:
        return jsonify({"error": "Please select a CSV file."}), 400

    uploaded = request.files["file"]
    if not uploaded.filename or not uploaded.filename.lower().endswith(".csv"):
        return jsonify({"error": "Please upload a .csv file."}), 400

    try:
        contamination = float(request.form.get("contamination", "0.05"))
        estimators = int(request.form.get("n_estimators", "200"))

        if not 0.001 <= contamination <= 0.5:
            return jsonify({"error": "Contamination must be between 0.001 and 0.5."}), 400
        if not 10 <= estimators <= 1000:
            return jsonify({"error": "Number of estimators must be between 10 and 1000."}), 400

        raw = uploaded.read()
        if not raw:
            return jsonify({"error": "The uploaded CSV file is empty."}), 400

        df = pd.read_csv(io.BytesIO(raw))
        if df.empty:
            return jsonify({"error": "The CSV contains no records."}), 400

        numeric_df = df.select_dtypes(include=[np.number]).copy()
        if numeric_df.shape[1] == 0:
            return jsonify({"error": "CSV must contain at least one numeric column."}), 400

        # IsolationForest cannot train with missing or infinite numeric values.
        if numeric_df.isna().any().any() or not np.isfinite(numeric_df.to_numpy()).all():
            return jsonify({"error": "Numeric columns contain missing or infinite values. Please clean them and upload again."}), 400

        if len(numeric_df) < 5:
            return jsonify({"error": "Please upload at least 5 data rows."}), 400

        model = IsolationForest(
            contamination=contamination,
            n_estimators=estimators,
            random_state=42
        )
        predictions = model.fit_predict(numeric_df)
        scores = -model.score_samples(numeric_df)

        result_df = df.copy()
        result_df["Anomaly"] = np.where(predictions == -1, "Anomaly", "Normal")
        result_df["Anomaly_Score"] = scores

        # Convert NumPy types and NaN values into JSON-safe Python values.
        results = result_df.replace({np.nan: None}).to_dict(orient="records")
        return jsonify({
            "total_records": int(len(result_df)),
            "normal_records": int((predictions == 1).sum()),
            "anomaly_records": int((predictions == -1).sum()),
            "anomaly_rate": round(float((predictions == -1).mean() * 100), 2),
            "feature_columns": numeric_df.columns.tolist(),
            "x_feature": numeric_df.columns[0],
            "y_feature": numeric_df.columns[1] if numeric_df.shape[1] > 1 else numeric_df.columns[0],
            "results": results
        })
    except UnicodeDecodeError:
        return jsonify({"error": "Could not read this CSV encoding. Please save it as UTF-8 CSV."}), 400
    except pd.errors.ParserError:
        return jsonify({"error": "CSV format looks invalid. Please check the file."}), 400
    except Exception as exc:
        app.logger.exception("Analysis failed")
        return jsonify({"error": f"Analysis failed: {str(exc)}"}), 400

@app.route("/sample")
def sample():
    """Download a sample dataset for testing."""
    rng = np.random.default_rng(42)
    normal = rng.normal(50, 10, (200, 2))
    anomalies = rng.uniform(90, 120, (10, 2))
    data = np.vstack([normal, anomalies])
    sample_df = pd.DataFrame(data, columns=["Feature_1", "Feature_2"])
    output = io.StringIO()
    sample_df.to_csv(output, index=False)
    response = make_response(output.getvalue())
    response.headers["Content-Type"] = "text/csv; charset=utf-8"
    response.headers["Content-Disposition"] = "attachment; filename=sample_anomaly_data.csv"
    return response

@app.route("/health")
def health():
    return jsonify({"status": "ok", "message": "Anomaly Detection System is running."})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
