from fastapi import APIRouter, HTTPException

from storage import read_data


router = APIRouter(
    prefix="/products",
    tags=["Products"]
)


# =====================================
# 1. GET ALL PRODUCTS
# =====================================

@router.get("")
def get_products():

    products = read_data("products")

    return products


# =====================================
# 2. GET PRODUCT BY ID
# =====================================

@router.get("/{product_id}")
def get_product(product_id: str):

    products = read_data("products")

    product = next(
        (
            item for item in products
            if str(item["id"]) == product_id
        ),
        None
    )

    if product is None:

        raise HTTPException(
            status_code=404,
            detail="Product not found."
        )

    return product