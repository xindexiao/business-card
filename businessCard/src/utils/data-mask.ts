/**
 * 数据脱敏工具函数
 */

/**
 * 手机号脱敏
 * @param phone 手机号
 * @returns 脱敏后的手机号
 */
export function maskPhone(phone: string): string {
  if (!phone || phone.length < 11) {
    return phone
  }
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 邮箱脱敏
 * @param email 邮箱地址
 * @returns 脱敏后的邮箱
 */
export function maskEmail(email: string): string {
  if (!email || !email.includes('@')) {
    return email
  }

  const at = email.indexOf('@')
  if (at <= 0 || at === email.length - 1) {
    return email
  }

  const local = email.slice(0, at)
  const domain = email.slice(at + 1)
  if (local.length <= 3) {
    return `${local}***@${domain}`
  }

  const masked = local.substring(0, 3) + '***'
  return `${masked}@${domain}`
}

/**
 * 身份证号脱敏
 * @param idCard 身份证号
 * @returns 脱敏后的身份证号
 */
export function maskIdCard(idCard: string): string {
  if (!idCard || idCard.length < 15) {
    return idCard
  }
  
  if (idCard.length === 15) {
    return idCard.replace(/(\d{6})\d{6}(\d{3})/, '$1******$2')
  }
  
  // 18位身份证号
  return idCard.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2')
}

/**
 * 姓名脱敏
 * @param name 姓名
 * @returns 脱敏后的姓名
 */
export function maskName(name: string): string {
  if (!name || name.length <= 1) {
    return name
  }
  
  if (name.length === 2) {
    return name.charAt(0) + '*'
  }
  
  // 姓名长度大于2，保留第一个和最后一个字符
  const firstChar = name.charAt(0)
  const lastChar = name.charAt(name.length - 1)
  const middleStars = '*'.repeat(name.length - 2)
  
  return firstChar + middleStars + lastChar
}

/**
 * 银行卡号脱敏
 * @param bankCard 银行卡号
 * @returns 脱敏后的银行卡号
 */
export function maskBankCard(bankCard: string): string {
  if (!bankCard || bankCard.length < 8) {
    return bankCard
  }
  
  // 保留前4位和后4位，中间用*代替
  const firstFour = bankCard.substring(0, 4)
  const lastFour = bankCard.substring(bankCard.length - 4)
  const middleStars = '*'.repeat(bankCard.length - 8)
  
  return firstFour + middleStars + lastFour
}