import shutil

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime

from download_images import (
    BACKEND, DATA_FILE, SEED_FILE, IMAGE_DIR,
    read_products, save_json, download_image
)


# ALTERNATIVE IMAGE URLS

ALTERNATIVES = {
    8: [
        "https://abfoto.pl/userdata/public/gfx/26537/Samsung-Galaxy-Tab-S9-11-5G-12256-GB-Beige---Rysik-S-Pen.webp",
        "https://mobileplanet.ua/uploads/product/2023-8-12/xsamsung-galaxy-tab-s9-8-128gb-5g-beige-sm-x716bzea-281048.webp.pagespeed.ic.UcE6UWVNTh.webp"
    ],
    10: [
        "https://www.matacanaria.com/18220-thickbox_default/samsung-buds-2-auricular-bluetooth-onyx-black-sm-r177.jpg",
        "https://heleos.com.sg/cdn/shop/files/Slide9_0bfe9584-d3d7-42e4-ac5e-f9d099f7ed25.jpg?v=1704779716"
    ],
    15: [
        "https://www.connectphone.tn/wp-content/uploads/2024/09/casque-sans-fil-bluetooth-jbl-tune-520bt-bleu-08.jpg",
        "https://f.fcdn.app/imgs/5e2f33/www.todolandia.com.uy/todeuy/e4a6/original/catalogo/6925281963636_azul_1/2000-2000/auricular-jbl-tune-520bt-azul.jpg"
    ],
    16: [
        "https://cdn2.cellphones.com.vn/x/media/catalog/product/s/m/sm-r940_003_l_perspective_silver_1_1_2.png",
        "https://media.extra.com/s/aurora/100363082_800/Samsung-Galaxy-Watch-6%2C-44MM%2C-Silver%2C?locale=en-GB%2Cen-%2A%2C%2A"
    ],
    27: [
        "https://shopatsc.com/cdn/shop/products/3_73d98cc8-20a6-47c8-834f-ff9f94f58f7a.jpg?v=1678086506",
        "https://tehno-mag.hr/upload/catalog/product/10581/14582-1_642566f80157b.jpg"
    ],
    29: [
        "https://gsmok.pl/pliki_opis/max_ladowarka-sieciowa-samsung-ta865w-65w-biala-usb-c-gp-ptu020sodwq-oryginal-bulk-a101345-2237-1.JPG",
        "https://www.mytrendyphone.dk/images/Samsung-Super-Fast-USB-C-Travel-Charger-EP-TA865-65W-Bulk-White-8809580800954-20102022-02-p.jpg"
    ],
    33: [
        "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/493839325/0/PUaIasDguD-mGKU83r5eh-Apple-iPhone-15-Plus-128-GB-Pink-493839325-i-1-1200Wx1200H.jpeg",
        "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MMS_118349326/fee_786_587_png"
    ],
    36: [
        "https://images.samsung.com/levant/smartphones/galaxy-s23/buy/product_color_phantom_black.png",
        "https://www.phoneu.ca/cdn/shop/products/10_4000_416f46a2-5d6e-4699-a0f4-63df39e3d7d9.jpg?v=1682658873&width=1445"
    ],
    38: [
        "https://images.samsung.com/is/image/samsung/assets/de/offer/galaxy-a55/buypage/image-carousel/240301_samsung_a55_awesome_navy_Karousel_buypage_720x720px.jpg?imbypass=true",
        "https://i5.walmartimages.com/asr/7c179d03-ce88-4c8f-ae9d-035d481e67c5.480d7e0dff7b4723b80e487f80568cfd.jpeg"
    ],
    46: [
        "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534641_sd.jpg",
        "https://www.bhphotovideo.com/images/fb/apple_mtl73ll_a_14_macbook_pro_with_1793630.jpg"
    ],
    74: [
        "https://www.cd1.at/image/cache/catalog/9665/product_937792_0829059001664874175_original-1000x1000.jpg",
        "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_99148468?align=center&cdx=536&cdy=402&cox=0&coy=0&ex=536&ey=402&format=jpg&quality=80&resizesource=&sp=yes&strip=yes&trim=&unsharp=1.5x1+0.7+0.02&x=536&y=402"
    ],
    90: [
        "https://store.sony.co.nz/dw/image/v2/ABBC_PRD/on/demandware.static/-/Sites-sony-master-catalog/default/dw5978426a/images/ZV1M2/ZV1M2.png",
        "https://www.bhphotovideo.com/images/images2500x2500/sony_zv_1_ii_digital_camera_1767283.jpg"
    ],
    92: [
        "https://www.gameshopasia.com/cdn/shop/files/PS5ConsoleSlimDigital.jpg?v=1702201540&width=1445",
        "https://estore.ua/media/catalog/product/cache/8/image/600x600/9df78eab33525d08d6e5fb8d27136e95/s/o/sony-playstation-5-slim-digital-edition_1__6.jpeg"
    ],
    100: [
        "https://www.alternate.de/p/o/p/Dell_Mobile_Wireless_Mouse_MS3320W__Maus%40%40pnnd1j_1.jpg",
        "https://media.prod.bunnings.com.au/api/public/content/e44e62496990402dbd4faeb8ad2b6ec9?v=b3c7267f"
    ]
}


# RETRY SINGLE PRODUCT IMAGE

def retry_image(product):

    product_id = product["id"]

    # SKIP ALREADY DOWNLOADED IMAGES

    if product.get("image") == f"/products/product-{product_id}.webp":

        existing = download_image(product)

        if existing["status"] == "already_local":

            return existing

    attempts = []

    # TRY ALTERNATIVE URLS

    for url in ALTERNATIVES[product_id]:

        print(
            f"Trying: {product['name']}",
            flush=True
        )

        result = download_image({
            **product,
            "image": url
        })

        attempts.append(result)

        if result["status"] == "downloaded":

            print(
                f"SUCCESS: {product['name']}",
                flush=True
            )

            return {
                **result,
                "attempts": attempts
            }

    print(
        f"FAILED: {product['name']}",
        flush=True
    )

    return {
        "id": product_id,
        "name": product["name"],
        "status": "failed",
        "attempts": attempts
    }


# MAIN FUNCTION

def main():

    products = read_products(DATA_FILE)

    seed_products = read_products(SEED_FILE)

    ids = [p["id"] for p in products]

    seed_ids = [p["id"] for p in seed_products]

    # VALIDATE PRODUCT IDS

    if (
        len(ids) != len(set(ids))
        or len(seed_ids) != len(set(seed_ids))
        or set(ids) != set(seed_ids)
        or not set(ALTERNATIVES).issubset(set(ids))
    ):

        raise ValueError("Catalogue IDs do not match.")

    # CREATE BACKUP

    backup = BACKEND / "data" / "image_backups" / (
        "retry_" + datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    )

    backup.mkdir(parents=True)

    shutil.copy2(
        DATA_FILE,
        backup / "data_products.json"
    )

    shutil.copy2(
        SEED_FILE,
        backup / "seed_products.json"
    )

    IMAGE_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    # SELECT ONLY FAILED PRODUCTS

    targets = [
        p for p in products
        if p["id"] in ALTERNATIVES
    ]

    print(
        f"Checking {len(targets)} target products...",
        flush=True
    )

    # DOWNLOAD FOUR IMAGES CONCURRENTLY

    with ThreadPoolExecutor(max_workers=4) as executor:

        results = list(
            executor.map(retry_image, targets)
        )

    # COLLECT SUCCESSFUL IMAGE PATHS

    updates = {
        result["id"]: result["image"]
        for result in results
        if result["status"] != "failed"
    }

    # UPDATE BOTH JSON FILES

    for catalogue in (products, seed_products):

        for product in catalogue:

            if product["id"] in updates:

                product["image"] = updates[
                    product["id"]
                ]

    save_json(DATA_FILE, products)

    save_json(SEED_FILE, seed_products)

    # SAVE RETRY REPORT

    report = BACKEND / "data" / "image_retry_report.json"

    save_json(report, results)

    # DISPLAY SUMMARY

    print("\n----- RETRY SUMMARY -----")

    print("New downloads:", sum(
        r["status"] == "downloaded"
        for r in results
    ))

    print("Already local:", sum(
        r["status"] == "already_local"
        for r in results
    ))

    print("Still failed:", sum(
        r["status"] == "failed"
        for r in results
    ))

    print("Report:", report)

    for result in results:

        if result["status"] == "failed":

            print(f"- {result['id']}: {result['name']}")

            for attempt in result["attempts"]:

                print(
                    " ",
                    attempt.get("error", "Unknown error")
                )


if __name__ == "__main__":

    main()