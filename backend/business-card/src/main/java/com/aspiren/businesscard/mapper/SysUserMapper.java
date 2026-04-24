package com.aspiren.businesscard.mapper;

import com.aspiren.businesscard.entity.SysUser;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface SysUserMapper extends BaseMapper<SysUser> {

    @Select("SELECT * FROM sys_user WHERE open_id = #{openId} AND deleted = 0")
    SysUser findByOpenId(String openId);
}
