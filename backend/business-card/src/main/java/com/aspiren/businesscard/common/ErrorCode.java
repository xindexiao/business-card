package com.aspiren.businesscard.common;

import lombok.Getter;

@Getter
public enum ErrorCode {

    SUCCESS(200, "操作成功"),
    PARAM_ERROR(400, "参数错误"),
    UNAUTHORIZED(401, "未授权"),
    FORBIDDEN(403, "禁止访问"),
    NOT_FOUND(404, "资源不存在"),
    INTERNAL_ERROR(500, "服务器内部错误"),
    
    // 业务错误码
    CARD_NOT_FOUND(1001, "名片不存在"),
    CARD_RECOGNIZE_FAILED(1002, "名片识别失败"),
    FILE_UPLOAD_FAILED(1003, "文件上传失败"),
    USER_NOT_FOUND(1004, "用户不存在"),
    INVALID_FILE_TYPE(1005, "不支持的文件类型");

    private final Integer code;
    private final String message;

    ErrorCode(Integer code, String message) {
        this.code = code;
        this.message = message;
    }
}
