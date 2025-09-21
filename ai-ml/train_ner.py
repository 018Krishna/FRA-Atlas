# Minimal template — you must prepare TRAIN_DATA in spaCy format.
import spacy
from spacy.util import minibatch, compounding

TRAIN_DATA = [
    # ("raw text", {"entities":[(start, end, "LABEL"), ...]}),
    ("Name of holder: Arjun Singh Village: Bori Kalan Coordinates: 22.7513, 77.7255", {"entities":[(17,28,"PERSON"), (38,48,"VILLAGE")]}),
    # add many examples...
]

nlp = spacy.blank("en")
if "ner" not in nlp.pipe_names:
    ner = nlp.add_pipe("ner")
else:
    ner = nlp.get_pipe("ner")

for _, annotations in TRAIN_DATA:
    for ent in annotations.get("entities"):
        ner.add_label(ent[2])

optimizer = nlp.begin_training()
for itn in range(30):
    losses = {}
    batches = minibatch(TRAIN_DATA, size=compounding(4.0, 32.0, 1.001))
    for batch in batches:
        texts, annotations = zip(*batch)
        nlp.update(texts, annotations, sgd=optimizer, drop=0.2, losses=losses)
    print("Losses", losses)

nlp.to_disk("model_data/custom_ner")
print("Saved model to", "model_data/custom_ner")
