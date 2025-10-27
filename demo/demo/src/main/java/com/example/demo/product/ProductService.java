package com.example.demo.product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
  @Autowired
  private ProductRepository repository;
  
  public Product convertToEntity(ProductDTO productdto) {
	  Product product  =new Product();
	  
	  product.setPrice(productdto.getPrice());
	  product.setName(productdto.getName());
	  
	  product.setSku("SKU-"+System.currentTimeMillis());
	  return product;
  }
  public ProductDTO convertToDTO(Product product) {
	  ProductDTO dto = new ProductDTO();
	  dto.setName(product.getName());
	  dto.setId(product.getId());
	  dto.setPrice(product.getPrice());
	  return dto;
  }
  public ProductDTO createProduct(ProductDTO productDTO) {
	  Product product =  convertToEntity(productDTO);
	Product saveP=  repository.save(product);
	 return convertToDTO(saveP);
	  
  }
  public ProductDTO getProductById(Long id) {
	  Optional<Product> productO= repository.findById(id);
	  if(productO.isPresent()) {
		  Product pro = productO.get();
		  return convertToDTO(pro);
	  }else {
		  return null;
	  }
  }
  public List<ProductDTO> getAllProducts(){
	  List<Product> products = repository.findAll();
	  List<ProductDTO>productdto = new ArrayList<>();
	  for(Product p : products) {
		  productdto.add(convertToDTO(p));
	  }
	  return productdto;
	  
  }
  public ProductDTO updateProduct(Long id , ProductDTO productdto) {
	  Optional<Product> productO = repository.findById(id);
	  if(productO.isPresent()) {
		  Product exist = productO.get();
		  exist.setName(productdto.getName());
		  exist.setPrice(productdto.getPrice());
		  Product update = repository.save(exist);
		  return convertToDTO(update);
	  }else {
		  return null;
	  }
  }
  public void deleteProduct(Long id) {
      if (repository.existsById(id)) {
          repository.deleteById(id);
      } else {
      }
  }
}
