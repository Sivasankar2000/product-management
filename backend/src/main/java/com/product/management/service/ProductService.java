package com.product.management.service;

import com.product.management.dto.ProductRequest;
import com.product.management.dto.ProductResponse;
import com.product.management.entity.Product;
import com.product.management.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // CREATE
    public ProductResponse saveProduct(ProductRequest request) {

        Product product = new Product();

        product.setProductName(request.getProductName());
        product.setProductPrice(request.getProductPrice());

        Product savedProduct = productRepository.save(product);

        ProductResponse response = new ProductResponse();

        response.setId(savedProduct.getId());
        response.setProductName(savedProduct.getProductName());
        response.setProductPrice(savedProduct.getProductPrice());

        return response;
    }

    // READ ALL
    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // READ BY ID
    @Transactional(readOnly = true)
    public Optional<ProductResponse> getProductById(Long id) {

        return productRepository.findById(id)
                .map(this::mapToResponse);
    }

    // UPDATE
    public ProductResponse updateProduct(Long id, ProductRequest updatedProductRequest) {

        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        existingProduct.update(
                updatedProductRequest.getProductName(),
                updatedProductRequest.getProductPrice()
        );

        return mapToResponse(existingProduct);
    }

    // DELETE PRODUCT
    public boolean deleteProduct(Long id) {

        if (!productRepository.existsById(id)) {
            return false;
        }

        productRepository.deleteById(id);

        return true;
    }


    private ProductResponse mapToResponse(Product product) {

        ProductResponse response = new ProductResponse();

        response.setId(product.getId());
        response.setProductName(product.getProductName());
        response.setProductPrice(product.getProductPrice());

        return response;
    }
}