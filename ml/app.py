from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import re
import pandas as pd

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend access

# Load pre-trained model
model = joblib.load("model.pkl")

# Helper functions
def count_special_chars(s):
    return len(re.findall(r"[^a-zA-Z0-9]", s))

def count_emojis(s):
    return len(re.findall(r"[\U0001F600-\U0001F64F\u2600-\u26FF\u2700-\u27BF]", s))

def generate_reason(pred, features):
    reasons = []

    if features["special_chars"] > 3:
        reasons.append("Username contains excessive special characters.")

    if features["followers"] < 20:
        reasons.append("Very low follower count.")

    if features["emoji_count"] > 3:
        reasons.append("Bio contains a lot of emojis, which may seem bot-like.")

    if features["bio_length"] < 10:
        reasons.append("Bio is too short or missing important details.")

    if features["username_length"] < 5:
        reasons.append("Suspiciously short username.")

    if pred == 0 and not reasons:
        return "Profile appears authentic based on normal follower patterns and complete bio."

    if not reasons:
        return "No obvious red flags, but profile matches this class pattern."

    return " ".join(reasons)

@app.route('/predict', methods=['POST'])

def predict():
    try:
        data = request.get_json()
        print("🔍 Incoming data:", data)

        username = data.get("username", "")
        bio = data.get("bio", "")
        followers = int(data.get("followers", 0))

        # Preprocess input
        input_df = pd.DataFrame([{
            "username_length": len(username),
            "special_chars": count_special_chars(username),
            "bio_length": len(bio),
            "emoji_count": count_emojis(bio),
            "followers": followers
        }])

        # Prediction
        prediction = model.predict(input_df)[0]
        confidence = model.predict_proba(input_df).max()

        verdicts = {
            0: "Genuine",
            1: "Suspicious",
            2: "Fake"
        }

        explanation = generate_reason(prediction, input_df.iloc[0].to_dict())

        return jsonify({
            "verdict": verdicts.get(prediction, "Unknown"),
            "confidence": round(confidence * 100, 2),
            "explanation": explanation
        })

    except Exception as e:
        print("❌ Error in /predict:", str(e))
        return jsonify({"error": "Invalid input or internal error"}), 400

if __name__ == '__main__':
    app.run(port=5001)  # ✅ Match React frontend call

