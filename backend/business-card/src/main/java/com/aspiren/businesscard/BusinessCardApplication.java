package com.aspiren.businesscard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BusinessCardApplication {

    public static void main(String[] args) {
        SpringApplication.run(BusinessCardApplication.class, args);
        System.out.println("========================================");
        System.out.println("  电子名片小程序后端服务启动成功！");
        System.out.println("  访问地址: http://localhost:8080/api/v1");
        System.out.println("========================================");
    }
}
