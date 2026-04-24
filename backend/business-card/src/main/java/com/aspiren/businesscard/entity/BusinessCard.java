package com.aspiren.businesscard.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("business_card")
public class BusinessCard {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;

    private String name;

    private String title;

    private String company;

    private String department;

    private String phone;

    private String email;

    private String address;

    private String website;

    private String wechat;

    @TableField("avatar_url")
    private String avatarUrl;

    @TableField("card_image_url")
    private String cardImageUrl;

    @TableField("category_id")
    private Long categoryId;

    private String remark;

    private Integer status;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    @TableLogic
    @TableField(fill = FieldFill.INSERT)
    private Integer deleted;
}
