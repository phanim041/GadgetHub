from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field, field_validator

from storage import read_data, update_data
from security import get_authenticated_user


router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


# ADDRESS MODEL

class Address(BaseModel):

    street: str = Field(min_length=1, max_length=300)

    city: str = Field(min_length=1, max_length=100)

    pincode: str = Field(pattern=r"^[0-9]{6}$")

    @field_validator("street", "city", mode="before")
    @classmethod
    def clean_address(cls, value):

        return value.strip() if isinstance(value, str) else value


# ORDER ITEM MODEL

class OrderItem(BaseModel):

    productId: int = Field(gt=0)

    quantity: int = Field(gt=0)


# ORDER REQUEST MODEL

class OrderRequest(BaseModel):

    customerName: str = Field(min_length=1, max_length=100)

    phone: str = Field(pattern=r"^[0-9]{10}$")

    address: Address

    items: list[OrderItem] = Field(
        min_length=1,
        max_length=100
    )

    paymentMethod: str = "Cash on Delivery"

    @field_validator("customerName", mode="before")
    @classmethod
    def clean_name(cls, value):

        return value.strip() if isinstance(value, str) else value


# PLACE ORDER

@router.post("", status_code=201)
def place_order(
    order: OrderRequest,
    current_user: dict = Depends(get_authenticated_user)
):

    if order.paymentMethod != "Cash on Delivery":

        raise HTTPException(
            status_code=400,
            detail="Invalid payment method."
        )

    products = read_data("products")

    order_items = []

    total = 0

    # Combine quantities if the same product appears multiple times

    requested_items = {}

    for item in order.items:

        requested_items[item.productId] = (
            requested_items.get(item.productId, 0)
            + item.quantity
        )

    # Validate each requested product

    for product_id, quantity in requested_items.items():

        product = next(
            (
                p for p in products
                if str(p["id"]) == str(product_id)
            ),
            None
        )

        # CHECK PRODUCT EXISTS

        if product is None:

            raise HTTPException(
                status_code=404,
                detail=f"Product {product_id} not found."
            )

        # CHECK PRODUCT STOCK

        available_stock = int(
            product.get("stock", 0)
        )

        if available_stock <= 0:

            raise HTTPException(
                status_code=400,
                detail=f"{product['name']} is out of stock."
            )

        # CHECK REQUESTED QUANTITY

        if quantity > available_stock:

            raise HTTPException(
                status_code=400,
                detail=(
                    f"Only {available_stock} units of "
                    f"{product['name']} are available."
                )
            )

        # PREPARE ORDER ITEM

        order_items.append({
            "productId": product["id"],
            "name": product["name"],
            "category": product["category"],
            "price": product["price"],
            "quantity": quantity
        })

        total += product["price"] * quantity

    # CREATE ORDER

    new_order = {
        "userId": current_user["id"],
        "email": current_user["email"],
        "customerName": order.customerName,
        "phone": order.phone,
        "address": order.address.model_dump(),
        "items": order_items,
        "total": total,
        "paymentMethod": order.paymentMethod,
        "status": "Placed",
        "date": datetime.now(timezone.utc).isoformat()
    }

    # SAVE ORDER

    def save_order(orders):

        new_order["id"] = max(
            (int(item["id"]) for item in orders),
            default=0
        ) + 1

        orders.append(new_order)

        return orders

    update_data("orders", save_order)

    return new_order


# GET LOGGED-IN USER ORDERS

@router.get("")
def get_orders(
    current_user: dict = Depends(get_authenticated_user)
):

    orders = read_data("orders")

    user_orders = [
        order for order in orders
        if str(order["userId"]) == str(current_user["id"])
    ]

    return user_orders


# GET SINGLE ORDER DETAILS

@router.get("/{order_id}")
def get_order(
    order_id: int,
    current_user: dict = Depends(get_authenticated_user)
):

    orders = read_data("orders")

    order = next(
        (
            item for item in orders
            if str(item["id"]) == str(order_id)
            and str(item["userId"]) == str(current_user["id"])
        ),
        None
    )

    if order is None:

        raise HTTPException(
            status_code=404,
            detail="Order not found."
        )

    return order


# CANCEL ORDER

@router.patch("/{order_id}/cancel")
def cancel_order(
    order_id: int,
    current_user: dict = Depends(get_authenticated_user)
):

    cancelled_order = None

    def update_order(orders):

        nonlocal cancelled_order

        for order in orders:

            if (
                str(order["id"]) == str(order_id)
                and str(order["userId"]) == str(current_user["id"])
            ):

                if order["status"] == "Cancelled":

                    raise HTTPException(
                        status_code=400,
                        detail="Order is already cancelled."
                    )

                if order["status"] != "Placed":

                    raise HTTPException(
                        status_code=400,
                        detail="This order cannot be cancelled."
                    )

                order["status"] = "Cancelled"

                order["cancelledAt"] = (
                    datetime.now(timezone.utc).isoformat()
                )

                cancelled_order = order

                return orders

        raise HTTPException(
            status_code=404,
            detail="Order not found."
        )

    update_data("orders", update_order)

    return cancelled_order