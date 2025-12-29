import os
from typing import Annotated, Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import jwt
from pydantic import BaseModel

security = HTTPBearer()

class User(BaseModel):
    id: str
    email: str
    name: Optional[str] = None

async def get_current_user(
    token: Annotated[HTTPAuthorizationCredentials, Depends(security)]
) -> User:
    try:
        # Verify the JWT token
        # AUTH_SECRET must be shared between auth-server and backend
        secret = os.getenv("AUTH_SECRET", "default-secret-change-in-production")
        if not secret:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Backend configuration error: Missing secret key",
            )
            
        payload = jwt.decode(token.credentials, secret, algorithms=["HS256"])
        
        # better-auth JWT payload structure may vary, adjust based on actual token
        return User(
            id=payload.get("sub"), # User ID usually in sub
            email=payload.get("email"),
            name=payload.get("name")
        )
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
