from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import stripe
import os
from dotenv import load_dotenv
import uvicorn
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

app = FastAPI(title="Jinadari Payment Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PaymentRequest(BaseModel):
    amount: int
    currency: str = "lkr"
    order_id: str

@app.post("/api/payment/create-intent")
async def create_payment(request: PaymentRequest):
    try:
        intent = stripe.PaymentIntent.create(
            amount=request.amount,
            currency=request.currency,
            metadata={"order_id": request.order_id}
        )
        return {
            "message": "Payment Intent Created!",
            "clientSecret": intent.client_secret
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    print("Starting Payment Service on port 5003...")
    uvicorn.run("main:app", host="0.0.0.0", port=5003, reload=True)