package com.aspiren.businesscard.service;

import com.aspiren.businesscard.entity.CardCategory;
import com.aspiren.businesscard.mapper.CardCategoryMapper;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class CardCategoryService {

    private final CardCategoryMapper cardCategoryMapper;

    @Transactional(rollbackFor = Exception.class)
    public CardCategory createCategory(Long userId, String name) {
        CardCategory category = new CardCategory();
        category.setUserId(userId);
        category.setName(name);
        category.setSortOrder(0);
        
        cardCategoryMapper.insert(category);
        log.info("创建分类成功，id: {}", category.getId());
        
        return category;
    }

    @Transactional(rollbackFor = Exception.class)
    public void deleteCategory(Long userId, Long categoryId) {
        LambdaQueryWrapper<CardCategory> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(CardCategory::getId, categoryId)
               .eq(CardCategory::getUserId, userId);
        
        cardCategoryMapper.delete(wrapper);
        log.info("删除分类成功，id: {}", categoryId);
    }

    public List<CardCategory> listCategories(Long userId) {
        LambdaQueryWrapper<CardCategory> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(CardCategory::getUserId, userId)
               .orderByAsc(CardCategory::getSortOrder);
        
        return cardCategoryMapper.selectList(wrapper);
    }
}
