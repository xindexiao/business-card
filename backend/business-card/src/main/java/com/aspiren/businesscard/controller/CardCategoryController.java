package com.aspiren.businesscard.controller;

import com.aspiren.businesscard.common.Result;
import com.aspiren.businesscard.entity.CardCategory;
import com.aspiren.businesscard.service.CardCategoryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/category")
@RequiredArgsConstructor
public class CardCategoryController {

    private final CardCategoryService cardCategoryService;

    @PostMapping
    public Result<CardCategory> createCategory(@RequestParam String name) {
        Long userId = getCurrentUserId();
        CardCategory category = cardCategoryService.createCategory(userId, name);
        return Result.success("创建成功", category);
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteCategory(@PathVariable Long id) {
        Long userId = getCurrentUserId();
        cardCategoryService.deleteCategory(userId, id);
        return Result.success();
    }

    @GetMapping("/list")
    public Result<List<CardCategory>> listCategories() {
        Long userId = getCurrentUserId();
        List<CardCategory> categories = cardCategoryService.listCategories(userId);
        return Result.success(categories);
    }

    private Long getCurrentUserId() {
        // TODO: 从JWT token中获取用户ID
        return 1L;
    }
}
