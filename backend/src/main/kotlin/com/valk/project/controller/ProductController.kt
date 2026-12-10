package com.valk.project.controller

import com.valk.project.dto.ProductV1
import com.valk.project.dto.ProductV2
import com.valk.project.service.ProductService
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/products")
class ProductController(private val productService: ProductService) {

    @GetMapping(vers = "1.0")
    fun getProductsV1(): List<ProductV1> {
        return productService.getProductsForV1()
    }

    @GetMapping(vers = "2.0")
    fun getProductsV2(): List<ProductV2> {
        return productService.getProductsForV2()
    }
}
