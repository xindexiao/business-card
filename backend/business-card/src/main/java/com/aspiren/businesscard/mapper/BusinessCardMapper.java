package com.aspiren.businesscard.mapper;

import com.aspiren.businesscard.entity.BusinessCard;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface BusinessCardMapper extends BaseMapper<BusinessCard> {

    @Select("SELECT * FROM business_card WHERE user_id = #{userId} AND deleted = 0 " +
            "AND (name LIKE CONCAT('%',#{keyword},'%') " +
            "OR company LIKE CONCAT('%',#{keyword},'%') " +
            "OR phone LIKE CONCAT('%',#{keyword},'%') " +
            "OR email LIKE CONCAT('%',#{keyword},'%')) " +
            "ORDER BY create_time DESC")
    List<BusinessCard> searchByKeyword(@Param("userId") Long userId, @Param("keyword") String keyword);
}
