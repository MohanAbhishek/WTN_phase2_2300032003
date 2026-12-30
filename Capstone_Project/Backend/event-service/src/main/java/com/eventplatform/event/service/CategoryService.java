package com.eventplatform.event.service;

import com.eventplatform.event.dto.CategoryRequest;
import com.eventplatform.event.dto.CategoryResponse;
import com.eventplatform.event.exception.CategoryNotFoundException;
import com.eventplatform.event.exception.DuplicateCategoryException;
import com.eventplatform.event.model.EventCategory;
import com.eventplatform.event.repository.EventCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final EventCategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllCategories(boolean activeOnly) {
        List<EventCategory> categories = activeOnly ? categoryRepository.findByActiveTrue() : categoryRepository.findAll();
        return categories.stream().map(CategoryResponse::fromEntity).toList();
    }

    @Transactional(readOnly = true)
    public CategoryResponse getCategoryById(Long id) {
        EventCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + id));
        return CategoryResponse.fromEntity(category);
    }

    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {
        if (categoryRepository.existsByNameIgnoreCase(request.getName())) {
            throw new DuplicateCategoryException("Category already exists with name: " + request.getName());
        }

        EventCategory category = EventCategory.builder()
                .name(request.getName())
                .description(request.getDescription())
                .icon(request.getIcon())
                .active(request.getActive() != null ? request.getActive() : true)
                .build();
        category.generateSlugIfNeeded();

        EventCategory saved = categoryRepository.save(category);
        return CategoryResponse.fromEntity(saved);
    }

    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        EventCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + id));

        if (request.getName() != null && !request.getName().equalsIgnoreCase(category.getName())) {
            if (categoryRepository.existsByNameIgnoreCase(request.getName())) {
                throw new DuplicateCategoryException("Category already exists with name: " + request.getName());
            }
            category.setName(request.getName());
            category.setSlug(null); // regenerate slug
            category.generateSlugIfNeeded();
        }

        if (request.getDescription() != null) {
            category.setDescription(request.getDescription());
        }
        if (request.getIcon() != null) {
            category.setIcon(request.getIcon());
        }
        if (request.getActive() != null) {
            category.setActive(request.getActive());
        }

        EventCategory updated = categoryRepository.save(category);
        return CategoryResponse.fromEntity(updated);
    }

    @Transactional
    public void deleteCategory(Long id) {
        EventCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + id));
        categoryRepository.delete(category);
    }
}
