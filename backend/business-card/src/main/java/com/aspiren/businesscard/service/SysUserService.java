package com.aspiren.businesscard.service;

import com.aspiren.businesscard.common.BusinessException;
import com.aspiren.businesscard.common.ErrorCode;
import com.aspiren.businesscard.entity.SysUser;
import com.aspiren.businesscard.mapper.SysUserMapper;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class SysUserService {

    private final SysUserMapper sysUserMapper;

    @Transactional(rollbackFor = Exception.class)
    public SysUser createOrUpdateUser(String openId, String nickname, String avatar) {
        LambdaQueryWrapper<SysUser> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysUser::getOpenId, openId);
        SysUser user = sysUserMapper.selectOne(wrapper);
        
        if (user == null) {
            user = new SysUser();
            user.setOpenId(openId);
            user.setNickname(nickname);
            user.setAvatar(avatar);
            user.setUserType(1); // 个人用户
            user.setStatus(1);
            sysUserMapper.insert(user);
            log.info("创建新用户，openId: {}", openId);
        } else {
            user.setNickname(nickname);
            user.setAvatar(avatar);
            sysUserMapper.updateById(user);
            log.info("更新用户信息，openId: {}", openId);
        }
        
        return user;
    }

    public SysUser getUserById(Long userId) {
        SysUser user = sysUserMapper.selectById(userId);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND);
        }
        return user;
    }

    public SysUser getUserByOpenId(String openId) {
        LambdaQueryWrapper<SysUser> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysUser::getOpenId, openId);
        return sysUserMapper.selectOne(wrapper);
    }
}
