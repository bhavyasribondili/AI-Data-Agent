from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import io

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

data_store = {"df": None}  # store uploaded Excel data

class QuestionRequest(BaseModel):
    question: str

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    content = await file.read()
    df = pd.read_excel(io.BytesIO(content))
    data_store["df"] = df
    return {"message": f"File '{file.filename}' uploaded successfully."}

@app.post("/ask")
async def ask_question(request: QuestionRequest):
    if data_store["df"] is None:
        return {"question": request.question, "answer": "❌ No file uploaded.", "chart": None}
    
    df = data_store["df"]
    q = request.question.lower()

    try:
        # Numeric analysis
        if "average" in q or "mean" in q:
            for col in df.select_dtypes(include='number').columns:
                if col.lower() in q:
                    avg = df[col].mean()
                    return {"question": request.question, "answer": f"Average {col}: {avg}", "chart": None}
        if "sum" in q:
            for col in df.select_dtypes(include='number').columns:
                if col.lower() in q:
                    s = df[col].sum()
                    return {"question": request.question, "answer": f"Sum of {col}: {s}", "chart": None}
        if "max" in q or "maximum" in q:
            for col in df.select_dtypes(include='number').columns:
                if col.lower() in q:
                    m = df[col].max()
                    return {"question": request.question, "answer": f"Maximum of {col}: {m}", "chart": None}
        if "min" in q or "minimum" in q:
            for col in df.select_dtypes(include='number').columns:
                if col.lower() in q:
                    m = df[col].min()
                    return {"question": request.question, "answer": f"Minimum of {col}: {m}", "chart": None}

        # List of values
        if "list" in q or "names" in q:
            for col in df.columns:
                if col.lower() in q:
                    values = df[col].dropna().tolist()
                    return {"question": request.question, "answer": f"{col} values: {values}", "chart": None}

        # Chart generation
        if "distribution" in q or "chart" in q or "pie" in q or "bar" in q:
            for col in df.columns:
                if col.lower() in q:
                    counts = df[col].value_counts()
                    chart_type = "pie" if "pie" in q else "bar"
                    return {
                        "question": request.question,
                        "answer": f"{col} distribution",
                        "chart": {
                            "type": chart_type,
                            "labels": counts.index.tolist(),
                            "values": counts.values.tolist()
                        }
                    }

        return {"question": request.question, "answer": "❌ Could not detect a valid query.", "chart": None}
    except Exception as e:
        return {"question": request.question, "answer": f"❌ Error: {str(e)}", "chart": None}
