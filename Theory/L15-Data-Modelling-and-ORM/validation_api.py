from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title='Validation example')
class ProductInput(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    price: float = Field(gt=0)
    stock: int = Field(ge=0)

@app.post('/products', status_code=201)
def create_product(product: ProductInput):
    return product
