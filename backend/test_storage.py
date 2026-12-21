import unittest
import tempfile

from pathlib import Path

import storage


class TestStorage(unittest.TestCase):

    def setUp(self):

        self.temp_dir = tempfile.TemporaryDirectory()

        self.original_dir = storage.DATA_DIR

        storage.DATA_DIR = Path(self.temp_dir.name)


    def tearDown(self):

        storage.DATA_DIR = self.original_dir

        self.temp_dir.cleanup()


    # Test 1 - Initialize storage files

    def test_initialize_storage(self):

        storage.initialize_storage()

        for filename in storage.ALLOWED_FILES:

            self.assertTrue(
                storage.get_file_path(filename).exists()
            )


    # Test 2 - Read missing data

    def test_read_empty_data(self):

        data = storage.read_data("products")

        self.assertEqual(data, [])


    # Test 3 - Write and read data

    def test_write_and_read(self):

        products = [
            {
                "id": "test-1",
                "name": "Test Product",
                "price": 100
            }
        ]

        storage.write_data("products", products)

        result = storage.read_data("products")

        self.assertEqual(result, products)


    # Test 4 - Update existing data

    def test_update_data(self):

        storage.write_data("products", [])

        def add_product(products):

            products.append({
                "id": "test-2",
                "name": "New Product",
                "price": 200
            })

            return products

        storage.update_data("products", add_product)

        result = storage.read_data("products")

        self.assertEqual(len(result), 1)

        self.assertEqual(result[0]["name"], "New Product")


    # Test 5 - Invalid filename

    def test_invalid_filename(self):

        with self.assertRaises(ValueError):

            storage.read_data("invalid")


    # Test 6 - Invalid data format

    def test_invalid_data(self):

        with self.assertRaises(ValueError):

            storage.write_data("products", "invalid")


if __name__ == "__main__":

    unittest.main(verbosity=2)