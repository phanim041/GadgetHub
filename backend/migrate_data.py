import json

from pathlib import Path
from pwdlib import PasswordHash

from storage import (
    read_data,
    write_data,
    get_file_path
)


BASE_DIR = Path(__file__).resolve().parent

SOURCE_FILE = BASE_DIR.parent / "db.json"

password_hash = PasswordHash.recommended()


# Migrate existing JSON Server data

def migrate_data():

    if not SOURCE_FILE.exists():

        print("Error: db.json not found.")

        return


    # Read original data

    with open(SOURCE_FILE, "r", encoding="utf-8") as file:

        old_data = json.load(file)


    products = old_data.get("products", [])

    users = old_data.get("users", [])

    orders = old_data.get("orders", [])


    # Validate existing data

    for records in [products, users, orders]:

        if not isinstance(records, list):

            raise ValueError("Invalid source data format")


    # Hash existing user passwords

    migrated_users = []

    for user in users:

        new_user = user.copy()

        password = new_user.pop("password", None)

        if not isinstance(password, str) or not password:

            raise ValueError("Invalid existing user password")

        new_user["password_hash"] = password_hash.hash(password)

        new_user["role"] = "customer"

        migrated_users.append(new_user)


    # Prepare storage collections

    collections = {
        "products": products,
        "users": migrated_users,
        "orders": orders,
        "cart": [],
        "wishlist": []
    }


    # Prevent accidental overwrite

    for filename in collections:

        if get_file_path(filename).exists():

            if read_data(filename):

                print(
                    f"Migration stopped: "
                    f"{filename}.json already contains data."
                )

                return


    # Save migrated data

    for filename, records in collections.items():

        write_data(filename, records)

        print(
            f"{filename}.json: "
            f"{len(records)} records migrated."
        )


    print("\nMigration completed successfully!")

    print("Original db.json has not been modified.")


if __name__ == "__main__":

    migrate_data()