package com.aspiren.businesscard.controller;

import com.aspiren.businesscard.common.Result;
import com.aspiren.businesscard.dto.CardRecognizeDTO;
import com.aspiren.businesscard.entity.SysUser;
import com.aspiren.businesscard.service.BusinessCardService;
import com.aspiren.businesscard.service.SysUserService;
import com.aspiren.businesscard.vo.BusinessCardVO;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/card")
@RequiredArgsConstructor
public class BusinessCardController {

    private final BusinessCardService businessCardService;
    private final SysUserService sysUserService;

    @PostMapping("/recognize")
    public Result<BusinessCardVO> recognizeCard(@RequestParam("file") MultipartFile file) {
        log.info("接收到名片识别请求，文件名: {}, 大小: {} bytes", 
                file.getOriginalFilename(), file.getSize());
        
        // 验证文件类型
        String originalFilename = file.getOriginalFilename();
        if (originalFilename != null) {
            String ext = originalFilename.substring(originalFilename.lastIndexOf(".") + 1).toLowerCase();
            if (!ext.matches("jpg|jpeg|png|pdf")) {
                return Result.error(400, "不支持的文件格式，仅支持 JPG、PNG、PDF");
            }
        }
        
        // TODO: 调用OCR服务进行识别
        // 模拟识别结果
        BusinessCardVO vo = new BusinessCardVO();
        vo.setName("张三");
        vo.setTitle("产品经理");
        vo.setCompany("科技有限公司");
        vo.setPhone("13800138000");
        vo.setEmail("zhangsan@example.com");
        vo.setAddress("北京市朝阳区");
        vo.setWebsite("www.example.com");
        
        return Result.success("识别成功", vo);
    }

    @PostMapping
    public Result<BusinessCardVO> createCard(@RequestBody CardRecognizeDTO dto) {
        Long userId = getCurrentUserId();
        BusinessCardVO vo = businessCardService.createCard(userId, dto);
        return Result.success("创建成功", vo);
    }

    @PutMapping("/{id}")
    public Result<BusinessCardVO> updateCard(@PathVariable Long id, @RequestBody CardRecognizeDTO dto) {
        Long userId = getCurrentUserId();
        BusinessCardVO vo = businessCardService.updateCard(userId, id, dto);
        return Result.success("更新成功", vo);
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteCard(@PathVariable Long id) {
        Long userId = getCurrentUserId();
        businessCardService.deleteCard(userId, id);
        return Result.success();
    }

    @GetMapping("/{id}")
    public Result<BusinessCardVO> getCard(@PathVariable Long id) {
        Long userId = getCurrentUserId();
        BusinessCardVO vo = businessCardService.getCardDetail(userId, id);
        return Result.success(vo);
    }

    @GetMapping("/list")
    public Result<Page<BusinessCardVO>> listCards(
            @RequestParam(defaultValue = "1") Integer page,
            @RequestParam(defaultValue = "10") Integer size,
            @RequestParam(required = false) String keyword) {
        Long userId = getCurrentUserId();
        Page<BusinessCardVO> result = businessCardService.listCards(userId, page, size, keyword);
        return Result.success(result);
    }

    private Long getCurrentUserId() {
        // TODO: 从JWT token中获取用户ID
        // 临时返回测试用户ID
        return 1L;
    }
}
