from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator


class ChatMessage(BaseModel):
    model_config = ConfigDict(extra="forbid")

    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=2000)

    @field_validator("content")
    @classmethod
    def content_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Message content must not be blank.")
        return value.strip()


class AssistantPropertyContext(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: str = Field(min_length=1, max_length=160)
    description: str = Field(default="", max_length=500)
    listing_type: Literal["rent", "sale"]
    property_type: Literal["student", "family"]
    city: str = Field(min_length=1, max_length=80)
    neighborhood: str = Field(min_length=1, max_length=80)
    price: float = Field(gt=0, le=1_000_000_000_000)
    currency: Literal["SYP", "USD"]
    area: float = Field(gt=0, le=100_000)
    bedrooms: int = Field(ge=0, le=100)
    bathrooms: int = Field(ge=0, le=100)
    floor: int = Field(ge=-10, le=300)
    features: list[str] = Field(default_factory=list, max_length=10)
    is_verified: bool


class ChatRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    message: str = Field(min_length=1, max_length=2000)
    history: list[ChatMessage] = Field(default_factory=list, max_length=12)
    properties: list[AssistantPropertyContext] = Field(default_factory=list, max_length=20)

    @field_validator("message")
    @classmethod
    def message_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Message must not be blank.")
        return value.strip()


class ChatResponse(BaseModel):
    message: str = Field(min_length=1, max_length=6000)
