import json
import shutil
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image, ImageOps


BACKEND = Path(__file__).resolve().parent

DATA_FILE = BACKEND / "data" / "products.json"

SEED_FILE = BACKEND / "seed" / "products.json"

IMAGE_DIR = BACKEND.parent / "public" / "products"

REPORT_FILE = BACKEND / "data" / "image_download_report.json"

MAX_BYTES = 15 * 1024 * 1024


# READ PRODUCT DATA

def read_products(path):

    with path.open("r", encoding="utf-8-sig") as file:

        return json.load(file)


# SAVE JSON DATA SAFELY

def save_json(path, data):

    temp = path.with_suffix(".tmp")

    temp.write_text(
        json.dumps(data, indent=4, ensure_ascii=False) + "\n",
        encoding="utf-8"
    )

    temp.replace(path)


# DOWNLOAD SINGLE PRODUCT IMAGE

def download_image(product):

    product_id = product["id"]

    name = product["name"]

    url = product.get("image") or ""

    filename = f"product-{product_id}.webp"

    local_path = f"/products/{filename}"

    destination = IMAGE_DIR / filename

    result = {
        "id": product_id,
        "name": name,
        "original_url": url
    }

    try:

        # SKIP ALREADY DOWNLOADED IMAGES

        if url == local_path:

            with Image.open(destination) as image:

                image.verify()

            return {
                **result,
                "status": "already_local",
                "image": local_path
            }

        # VALIDATE IMAGE URL

        if not url.startswith(("https://", "http://")):

            raise ValueError("No valid external image URL")

        # REQUEST THE IMAGE

        request = Request(
            url,
            headers={
                "User-Agent": "GadgetHub-Image-Downloader/1.0",
                "Accept": "image/*"
            }
        )

        with urlopen(request, timeout=20) as response:

            content = response.read(MAX_BYTES + 1)

        if len(content) > MAX_BYTES:

            raise ValueError("Image exceeds 15 MB")

        # VALIDATE AND OPTIMIZE IMAGE

        with Image.open(BytesIO(content)) as original:

            image = ImageOps.exif_transpose(original)

            image.thumbnail((800, 800))

            if "A" in image.getbands() or "transparency" in image.info:

                image = image.convert("RGBA")

            else:

                image = image.convert("RGB")

            temporary_file = destination.with_suffix(".tmp")

            image.save(
                temporary_file,
                "WEBP",
                quality=85
            )

            temporary_file.replace(destination)

        return {
            **result,
            "status": "downloaded",
            "image": local_path
        }

    except Exception as error:

        return {
            **result,
            "status": "failed",
            "error": str(error)
        }


# MAIN FUNCTION

def main():

    products = read_products(DATA_FILE)

    seed_products = read_products(SEED_FILE)

    ids = [product["id"] for product in products]

    seed_ids = [product["id"] for product in seed_products]

    # CHECK BOTH CATALOGUES

    if (
        len(ids) != len(set(ids))
        or len(seed_ids) != len(set(seed_ids))
        or set(ids) != set(seed_ids)
        or any(type(i) is not int or i < 1 for i in ids)
    ):

        raise ValueError(
            "Catalogue IDs must be unique positive integers "
            "and match in data and seed."
        )

    # BACK UP PRODUCT FILES

    backup_folder = (
        BACKEND
        / "data"
        / "image_backups"
        / datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    )

    backup_folder.mkdir(parents=True)

    shutil.copy2(
        DATA_FILE,
        backup_folder / "data_products.json"
    )

    shutil.copy2(
        SEED_FILE,
        backup_folder / "seed_products.json"
    )

    # CREATE IMAGE FOLDER AUTOMATICALLY

    IMAGE_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    print(f"Total products: {len(products)}")

    print(f"Backup: {backup_folder}\n")

    # DOWNLOAD 6 IMAGES CONCURRENTLY

    with ThreadPoolExecutor(max_workers=6) as executor:

        results = list(
            executor.map(download_image, products)
        )

    # COLLECT SUCCESSFULLY DOWNLOADED IMAGES

    updated_images = {}

    for result in results:

        print(f'{result["status"].upper()}: {result["name"]}')

        if result["status"] != "failed":

            updated_images[result["id"]] = result["image"]

    # UPDATE BOTH PRODUCT JSON FILES

    for catalogue in (products, seed_products):

        for product in catalogue:

            if product["id"] in updated_images:

                product["image"] = updated_images[
                    product["id"]
                ]

    save_json(DATA_FILE, products)

    save_json(SEED_FILE, seed_products)

    # DOWNLOAD STATISTICS

    failed = [
        result for result in results
        if result["status"] == "failed"
    ]

    downloaded = sum(
        result["status"] == "downloaded"
        for result in results
    )

    already_local = sum(
        result["status"] == "already_local"
        for result in results
    )

    # SAVE DOWNLOAD REPORT

    save_json(REPORT_FILE, results)

    print("\n----- DOWNLOAD SUMMARY -----")

    print(f"Downloaded: {downloaded}")

    print(f"Already local: {already_local}")

    print(f"Failed: {len(failed)}")

    print(f"Report: {REPORT_FILE}")

    # DISPLAY FAILED PRODUCTS

    if failed:

        print("\nFailed products:")

        for result in failed:

            print(
                f'- {result["id"]}: '
                f'{result["name"]}: '
                f'{result["error"]}'
            )


if __name__ == "__main__":

    main()