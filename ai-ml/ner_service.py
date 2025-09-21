from flask import Flask, request, jsonify
import spacy
import re
# import pytesseract
# from PIL import Image
# import dateparser # For robust date parsing

app = Flask(__name__)

# Load a custom trained spaCy model (after you've trained one)
# nlp = spacy.load("/path/to/your/custom_fra_ner_model")
# For now, keep en_core_web_sm as a placeholder, but understand its limitations
nlp = spacy.load("en_core_web_sm")

# Regex for coordinates (can be improved to also look for "Lat:" "Long:")
coord_re = re.compile(r'(?:Lat(?:itude)?)?:?\s*(-?\d+\.\d+)\s*(?:N|S)?(?:,|\s+)(?:Lon(?:gitude)?)?:?\s*(-?\d+\.\d+)\s*(?:E|W)?')
# Regex for Claim ID (example pattern, adjust as needed)
claim_id_re = re.compile(r'Claim\s*ID\s*[:\s]*([A-Z]{2,4}\/[\w\/]{3,}\/\d{2,4}\/\d+)')
# Regex for Aadhar (example pattern)
aadhar_re = re.compile(r'\d{4}\s?\d{4}\s?\d{4}')
# Regex for Area (example pattern for X.X Acres/Hectares)
area_re = re.compile(r'(\d+\.?\d*)\s*(Acres|Hectares|Ha)')
# Regex for Date of Filing (more robust patterns needed in real world)
date_filing_re = re.compile(r'(?:Date\s*of\s*Filing|Filing\s*Date)[\s:]*(\d{1,2}[-/ ]?\d{1,2}[-/ ]?\d{2,4}|\d{1,2}[-/ ]?[A-Za-z]{3,}[-/ ]?\d{2,4})')
# Regex for Date of Decision
date_decision_re = re.compile(r'(?:Date\s*of\s*Decision)[\s:]*(\d{1,2}[-/ ]?\d{1,2}[-/ ]?\d{2,4}|\d{1,2}[-/ ]?[A-Za-z]{3,}[-/ ]?\d{2,4})')

# Keywords for status mapping
status_keywords = {
    'approved': 'Approved',
    'granted': 'Approved',
    'rejected': 'Rejected',
    'denied': 'Rejected',
    'pending': 'Pending',
    'in-progress': 'In-progress',
    'under verification': 'In-progress',
    'filed': 'Filing',
    'received': 'Filing'
}

# Example of a more detailed extraction function
def extract_fra_details(text):
    doc = nlp(text)

    claim = {
        "holderName": "",
        "aadhar": "",
        "dob": "",
        "gender": "",
        "casteOrTribe": "",
        "familyMembers": 0,
        "contactAddress": "", # Will need more advanced parsing or custom NER
        "village": "",
        "block": "",
        "district": "",
        "state": "",
        "claimId": "",
        "dateOfClaimFiling": "",
        "claimType": "IFR", # Default, but try to extract from text
        "status": "Pending",
        "reasonForRejection": "",
        "dateOfDecision": "",
        "coordinates": {"type": "Point", "coordinates": [0, 0]},
        "areaOfLand": "",
        "forestType": "",
        "landUse": "",
        "oralEvidence": "",
        "traditionalKnowledge": ""
    }

    # 1. Regex-based Extractions (for structured/patterned data)
    # Claim ID
    m = claim_id_re.search(text)
    if m: claim["claimId"] = m.group(1).strip()

    # Aadhar
    m = aadhar_re.search(text)
    if m: claim["aadhar"] = m.group(0).replace(" ", "") # Remove spaces

    # Coordinates
    m = coord_re.search(text)
    if m:
        lon = float(m.group(1))
        lat = float(m.group(2))
        claim["coordinates"] = {"type": "Point", "coordinates": [lon, lat]}

    # Area of Land
    m = area_re.search(text)
    if m: claim["areaOfLand"] = f"{m.group(1).strip()} {m.group(2).strip()}" # e.g., "2.5 Acres"

    # Date of Claim Filing
    m = date_filing_re.search(text)
    if m: claim["dateOfClaimFiling"] = m.group(1).strip() # Consider dateparser for standardization

    # Date of Decision
    m = date_decision_re.search(text)
    if m: claim["dateOfDecision"] = m.group(1).strip()

    # 2. SpaCy NER for Named Entities
    for ent in doc.ents:
        if ent.label_ == "PERSON" and not claim["holderName"]: # Prioritize first PERSON as holderName
            claim["holderName"] = ent.text.strip()
        elif ent.label_ in ["GPE", "LOC"]:
            # Logic to differentiate village, block, district
            # Requires custom NER or more complex rule-based logic
            if "village" in ent.text.lower() or "gram panchayat" in ent.text.lower():
                claim["village"] = ent.text.strip().replace("village", "").replace("gram panchayat", "").strip()
            elif not claim["district"] and "district" in text.lower(): # Simple heuristic
                claim["district"] = ent.text.strip()
            elif not claim["village"]: # Fallback if no specific village detected
                claim["village"] = ent.text.strip()

    # 3. Keyword-based Extractions (less reliable than NER, but useful)
    lower_text = text.lower()

    # Claim Type
    if "ifr" in lower_text: claim["claimType"] = "IFR"
    elif "cr" in lower_text: claim["claimType"] = "CR"
    elif "cfr" in lower_text: claim["claimType"] = "CFR"

    # Status
    for k, v in status_keywords.items():
        if k in lower_text:
            claim["status"] = v
            break
    
    # Simple example for Gender (highly unreliable without better context/NER)
    if re.search(r'\b(female|females|s(?:m|t)\.)\b', lower_text):
        claim["gender"] = "Female"
    elif re.search(r'\b(male|m(?:r)?\.)\b', lower_text):
        claim["gender"] = "Male"

    # Simple example for Caste/Tribe (needs custom NER)
    if "scheduled tribe" in lower_text or "st" in lower_text:
        # This needs to extract the specific tribe name like "Gond"
        pass # Placeholder

    # Placeholder for other fields that require custom NER/advanced parsing:
    # contactAddress, block, state, reasonForRejection, forestType, landUse, oralEvidence, traditionalKnowledge

    return claim

@app.route("/ner", methods=["POST"])
def ner_endpoint():
    data = request.json
    text = data.get("text", "") # Assuming text is already extracted via OCR
    if not text:
        return jsonify({"error": "No text provided for extraction"}), 400

    extracted_claim = extract_fra_details(text)
    return jsonify({"claim": extracted_claim})

if __name__ == "__main__":
    app.run(port=5001, debug=True)

