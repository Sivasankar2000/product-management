
package com.product.management.controller;

import com.product.management.dto.ProductRequest;
import com.product.management.dto.ProductResponse;
import com.product.management.entity.Product;
import com.product.management.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // CREATE PRODUCT
    @PostMapping("/add")
    public ResponseEntity<ProductResponse> saveProduct(
            @RequestBody ProductRequest request) {

        ProductResponse savedProduct =
                productService.saveProduct(request);

        return ResponseEntity.status(201).body(savedProduct);
    }

    // GET ALL PRODUCTS
    @GetMapping("/all")
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long id) {

        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // DELETE PRODUCT
    @DeleteMapping("/remove/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable Long id) {

        boolean deleted = productService.deleteProduct(id);

        if (!deleted) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("Product does not exist");
        }

        return ResponseEntity
                .ok("Product deleted successfully");
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<ProductResponse> updateProduct(
            @PathVariable Long id,
            @RequestBody ProductRequest request) {

        ProductResponse updatedProduct = productService.updateProduct(id, request);

        return ResponseEntity.ok(updatedProduct);
    }
}
