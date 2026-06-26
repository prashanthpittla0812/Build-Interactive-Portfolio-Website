from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Dict, Any

from app.db.session import get_db
from app.db.models import ContactMessage

router = APIRouter()

class ContactRequest(BaseModel):
    name: str
    email: str
    message: str

@router.post("")
async def submit_contact_form(request: ContactRequest, db: Session = Depends(get_db)):
    try:
        new_message = ContactMessage(
            name=request.name,
            email=request.email,
            message=request.message
        )
        db.add(new_message)
        db.commit()
        db.refresh(new_message)
        return {"status": "success", "message": "Your message has been received."}
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while saving the message: {str(e)}"
        )
