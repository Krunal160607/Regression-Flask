import pickle

# Load model
with open("Gdp.pkl", "rb") as file:
    loaded_model = pickle.load(file)

print("Loaded")