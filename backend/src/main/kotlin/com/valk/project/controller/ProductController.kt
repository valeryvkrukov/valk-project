package com.valk.project.controller

import com.valk.project.dto.ProductV1
import com.valk.project.dto.ProductV2
import com.valk.project.service.ProductService
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api")
class ProductController @Autowired constructor(
    private val productService: ProductService
) {

    @GetMapping("/v1/products")
    fun getProductsV1(): List<ProductV1> {
        return productService.getProductsForV1()
    }

    @GetMapping("/v2/products")
    fun getProductsV2(): List<ProductV2> {
        return productService.getProductsForV2()
    }
}
