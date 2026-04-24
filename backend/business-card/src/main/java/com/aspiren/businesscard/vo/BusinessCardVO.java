package com.aspiren.businesscard.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class BusinessCardVO {

    private Long id;

    private String name;

    private String title;

    private String company;

    private String department;

    private String phone;

    private String email;

    private String address;

    private String website;

    private String wechat;

    private String avatarUrl;

    private String cardImageUrl;

    private Long categoryId;

    private String remark;

    private Integer status;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;
}
