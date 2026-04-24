package com.aspiren.businesscard.controller;

import com.aspiren.businesscard.common.Result;
import com.aspiren.businesscard.entity.SysUser;
import com.aspiren.businesscard.service.SysUserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final SysUserService sysUserService;

    @PostMapping("/login")
    public Result<Map<String, Object>> login(@RequestParam String code,
                                           @RequestParam(required = false) String nickname,
                                           @RequestParam(required = false) String avatar) {
        log.info("用户登录请求，code: {}", code);
        
        // TODO: 调用微信接口获取openid
        // 模拟微信登录
        String openId = "mock_openid_" + code;
        
        SysUser user = sysUserService.createOrUpdateUser(openId, nickname, avatar);
        
        // TODO: 生成JWT token
        String token = "mock_jwt_token_" + user.getId();
        
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("userId", user.getId());
        result.put("nickname", user.getNickname());
        result.put("avatar", user.getAvatar());
        result.put("userType", user.getUserType());
        
        return Result.success("登录成功", result);
    }

    @PostMapping("/refresh")
    public Result<Map<String, String>> refreshToken(@RequestParam String refreshToken) {
        log.info("刷新token请求");
        
        // TODO: 验证refreshToken并生成新的token
        String newToken = "new_mock_jwt_token";
        String newRefreshToken = "new_mock_refresh_token";
        
        Map<String, String> result = new HashMap<>();
        result.put("token", newToken);
        result.put("refreshToken", newRefreshToken);
        
        return Result.success("刷新成功", result);
    }
}
