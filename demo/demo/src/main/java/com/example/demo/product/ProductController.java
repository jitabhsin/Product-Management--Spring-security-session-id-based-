package com.example.demo.product;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
// --- ADD THIS IMPORT ---
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
	
	@Autowired
    private ProductService service;
	
	
	@PostMapping("/add")
	@PreAuthorize("hasRole('ADMIN')") // <-- ADMIN ONLY
	public String add(@RequestBody ProductDTO dto) {
		service.createProduct(dto);
		return "done";
	}
    
	@GetMapping("/all")
	@PreAuthorize("hasAnyRole('ADMIN', 'USER')") // <-- BOTH CAN VIEW
	public List<ProductDTO> getAll(){
		return service.getAllProducts();
	}
	
	@GetMapping("/{id}")
	@PreAuthorize("hasAnyRole('ADMIN', 'USER')") // <-- BOTH CAN VIEW
	public ProductDTO get(@PathVariable Long id) {
		return service.getProductById(id);
	}
    
	@PutMapping("/{id}")
	@PreAuthorize("hasRole('ADMIN')") // <-- ADMIN ONLY
	public String update(@PathVariable long id , @RequestBody ProductDTO dto) {
		service.updateProduct(id, dto);
		return "updated";
	}
	
	@DeleteMapping("/{id}")
	@PreAuthorize("hasRole('ADMIN')") // <-- ADMIN ONLY
	public String delete(@PathVariable Long id) {
		service.deleteProduct(id);
		return "deleted";
	}
}