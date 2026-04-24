package com.aspiren.businesscard.controller;

import com.aspiren.businesscard.common.Result;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/export")
public class ExportController {

    @GetMapping("/vcard")
    public void exportVCard(@RequestParam List<Long> cardIds, HttpServletResponse response) throws IOException {
        log.info("导出vCard，cardIds: {}", cardIds);
        
        response.setContentType("text/vcard;charset=UTF-8");
        response.setHeader("Content-Disposition", "attachment; filename=cards.vcf");
        
        PrintWriter writer = response.getWriter();
        
        // TODO: 查询名片数据并生成vCard格式
        for (Long cardId : cardIds) {
            writer.println("BEGIN:VCARD");
            writer.println("VERSION:3.0");
            writer.println("FN:张三");
            writer.println("TEL:13800138000");
            writer.println("EMAIL:zhangsan@example.com");
            writer.println("ORG:科技有限公司");
            writer.println("TITLE:产品经理");
            writer.println("END:VCARD");
        }
        
        writer.flush();
    }

    @GetMapping("/excel")
    public void exportExcel(@RequestParam List<Long> cardIds, HttpServletResponse response) throws IOException {
        log.info("导出Excel，cardIds: {}", cardIds);
        
        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename=cards.xlsx");
        
        // TODO: 使用EasyExcel生成Excel文件
        log.info("Excel导出功能待实现");
    }
}
