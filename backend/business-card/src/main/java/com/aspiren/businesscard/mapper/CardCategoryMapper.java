package com.aspiren.businesscard.mapper;

import com.aspiren.businesscard.entity.CardCategory;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface CardCategoryMapper extends BaseMapper<CardCategory> {

    @Select("SELECT * FROM card_category WHERE user_id = #{userId} AND deleted = 0 ORDER BY sort_order")
    List<CardCategory> findByUserId(Long userId);
}
