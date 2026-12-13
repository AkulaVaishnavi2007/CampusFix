package com.campusfix.service;
import java.util.*;
import org.springframework.stereotype.Service;
import com.campusfix.entity.*;
import com.campusfix.repository.*;
import com.campusfix.exception.*;
@Service
public class CategoryService {
    private final CategoryRepository categories;
    private final ComplaintRepository complaints;
    public CategoryService(CategoryRepository categories, ComplaintRepository complaints) { this.categories = categories; this.complaints = complaints; }
    public List<Category> all() { return categories.findAll(); }
    public Category get(Long id) { return categories.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found")); }
    public Category save(Long id, String name, String description) {
        Category c = id == null ? new Category() : get(id);
        if (!name.equalsIgnoreCase(c.getCategoryName()) && categories.existsByCategoryNameIgnoreCase(name))
            throw new BadRequestException("Category already exists");
        c.setCategoryName(name); c.setDescription(description);
        return categories.save(c);
    }
    public void delete(Long id) {
        if (complaints.existsByCategoryId(id)) throw new BadRequestException("Category has complaints");
        categories.delete(get(id));
    }
}
