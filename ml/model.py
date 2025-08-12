# ml/model.py
import re
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

def count_special_chars(s): return len(re.findall(r"[^a-zA-Z0-9]", s))
def count_emojis(s): return len(re.findall(r"[\U0001F600-\U0001F64F\U0001F300-\U0001F6FF]", s))

def train_model():
    data = [
        {"username": "john123", "bio": "Love traveling 🌍✈️", "followers": 150, "label": 0},
        {"username": "!!!alex$$", "bio": "🚀🔥🔥🔥🔥", "followers": 5, "label": 2},
        {"username": "susan_", "bio": "Food blogger and artist", "followers": 5000, "label": 0},
        {"username": "xy_z$", "bio": "😎", "followers": 20, "label": 2},
        {"username": "bot101", "bio": "🤖🤖 AI bot for real 🤖", "followers": 100, "label": 1},
        {"username": "maria_dev", "bio": "Engineer. Creator. Dreamer.", "followers": 12000, "label": 0},
        {"username": "asdf", "bio": "", "followers": 0, "label": 2},
        {"username": "semi_legit", "bio": "Follow for follow?", "followers": 75, "label": 1},
    ]

    df = pd.DataFrame(data)
    df["username_length"] = df["username"].apply(len)
    df["special_chars"] = df["username"].apply(count_special_chars)
    df["bio_length"] = df["bio"].apply(len)
    df["emoji_count"] = df["bio"].apply(count_emojis)

    features = ["username_length", "special_chars", "bio_length", "emoji_count", "followers"]
    X = df[features]
    y = df["label"]

    model = RandomForestClassifier()
    model.fit(X, y)

    joblib.dump(model, "model.pkl")

train_model()
