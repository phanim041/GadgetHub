import json
import os
import tempfile

from pathlib import Path
from threading import RLock


BASE_DIR = Path(__file__).resolve().parent

# Configurable storage location

DATA_DIR = Path(
    os.getenv("GADGETHUB_DATA_DIR") or str(BASE_DIR / "data")
).expanduser().resolve()

SEED_DIR = BASE_DIR / "seed"

DATA_DIR.mkdir(
    parents=True,
    exist_ok=True
)

storage_lock = RLock()


# ALLOWED JSON FILES

ALLOWED_FILES = {
    "products",
    "users",
    "orders",
    "cart",
    "wishlist"
}


# GET FILE PATH

def get_file_path(filename):

    if filename not in ALLOWED_FILES:

        raise ValueError("Invalid storage filename")

    return DATA_DIR / f"{filename}.json"


# READ JSON DATA

def read_data(filename):

    file_path = get_file_path(filename)

    with storage_lock:

        if not file_path.exists():

            return []

        with open(
            file_path,
            "r",
            encoding="utf-8"
        ) as file:

            data = json.load(file)

            if not isinstance(data, list):

                raise ValueError("Invalid JSON data format")

            return data


# WRITE JSON DATA

def write_data(filename, data):

    if not isinstance(data, list):

        raise ValueError("Data must be a list")

    file_path = get_file_path(filename)

    with storage_lock:

        temp_path = None

        try:

            with tempfile.NamedTemporaryFile(
                mode="w",
                encoding="utf-8",
                dir=DATA_DIR,
                suffix=".tmp",
                delete=False
            ) as file:

                temp_path = Path(file.name)

                json.dump(
                    data,
                    file,
                    indent=4,
                    ensure_ascii=False
                )

                file.flush()

                os.fsync(file.fileno())

            os.replace(temp_path, file_path)

        finally:

            if temp_path and temp_path.exists():

                temp_path.unlink()

    return data


# UPDATE JSON DATA SAFELY

def update_data(filename, update_function):

    with storage_lock:

        data = read_data(filename)

        updated_data = update_function(data)

        return write_data(filename, updated_data)


# INITIALIZE STORAGE FILES

def initialize_storage():

    with storage_lock:

        for filename in ALLOWED_FILES:

            file_path = get_file_path(filename)

            if not file_path.exists():

                if filename == "products":

                    seed_path = SEED_DIR / "products.json"

                    if seed_path.exists():

                        with open(
                            seed_path,
                            "r",
                            encoding="utf-8"
                        ) as file:

                            products = json.load(file)

                        write_data(
                            filename,
                            products
                        )

                        continue

                write_data(filename, [])