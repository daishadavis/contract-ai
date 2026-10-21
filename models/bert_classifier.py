"""Using Legal-Bert """
from preprocessing.clause_splitter import preprocessing
from models.baseline import split_data
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_NAME = "distilbert-base-uncased"
BATCH_SIZE = 8

def load_model(num_labels):
    """Loading Bert Model"""
    tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
    
    model = AutoModelForSequenceClassification.from_pretrained(
        MODEL_NAME,
        num_labels=num_labels
    )
    
    return tokenizer, model

def get_device():
    """Allows Pytorch to check which device is available to use"""
    cuda = torch.cuda.is_available()
    mps = torch.backends.mps.is_available()
    
    if cuda:
        device = torch.device("cuda")
    elif mps:
         device = torch.device("mps")
    else:
        device = torch.device("cpu")
        
    print(f"Using device: {device}")
    return device

def tokenize_data(text, tokenizer):
    """Tokenizer"""
    
    return tokenizer(
        text,
        padding=True,
        truncation=True,
        max_length=512,
        return_tensors="pt"
    )
    
def train_bert(model, tokenizer, texts, labels, device, epochs=3):
    """Training the Bert Model"""
    
    model.to(device)
    model.train()
    
    optimizer = torch.optim.AdamW(model.parameters(), lr=2e-5)
    
    for epoch in range(epochs):
        for i in range(0, len(texts), BATCH_SIZE):
            batch_texts = texts.tolist()[i:i + BATCH_SIZE]
            batch_labels = labels.values[i:i + BATCH_SIZE]
            
            # tokenize just this batch
            inputs = tokenize_data(batch_texts, tokenizer)
            inputs = {k: v.to(device) for k, v in inputs.items()}
            batch_labels = torch.tensor(batch_labels).to(device)
            
            # then train on this batch...
            optimizer.zero_grad()
            outputs = model(**inputs, labels=batch_labels)
            loss = outputs.loss
            loss.backward()
            optimizer.step()
            print(f"Epoch {epoch+1}, Loss: {loss.item()}")
    
    return model

def evaluate_bert(model, tokenizer, texts, labels, device):
    """Evaluate the Bert Model"""
    model.eval()
    inputs = tokenize_data(texts.tolist(), tokenizer)
    inputs = {k: v.to(device) for k, v in inputs.items()}
    with torch.no_grad():
        outputs = model(**inputs)
        predictions = torch.argmax(outputs.logits, dim=1)
    
    accuracy = (predictions.cpu() == torch.tensor(labels.values)).float().mean()
    print(f"Accuracy: {accuracy:.2f}")
    
    return predictions

def load_saved_model():
    """Loading saved BERT Model"""
    tokenizer = AutoTokenizer.from_pretrained("saved_models/legal_bert_cuad")
    model = AutoModelForSequenceClassification.from_pretrained("saved_models/legal_bert_cuad")
    
    return tokenizer, model

def predict_clause(model, tokenizer, clause, device):
    """Predict the class id for a single clause"""
    model.eval()
    inputs = tokenize_data([clause], tokenizer)
    inputs = {k: v.to(device) for k, v in inputs.items()}
    
    with torch.no_grad():
        outputs = model(**inputs)
        predictions = torch.argmax(outputs.logits, dim=1)
    
    return predictions.item()
    
    
    
if __name__ == "__main__":
    device = get_device()
    tokenizer, model = load_saved_model()
    model.to(device)
    clause = "Either party may terminate this agreement at any time without cause or prior notice."
    print(predict_clause(model, tokenizer, clause, device))

