package com.aspiren.businesscard.service;

import com.aspiren.businesscard.common.BusinessException;
import com.aspiren.businesscard.common.ErrorCode;
import com.aspiren.businesscard.dto.CardRecognizeDTO;
import com.aspiren.businesscard.entity.BusinessCard;
import com.aspiren.businesscard.mapper.BusinessCardMapper;
import com.aspiren.businesscard.vo.BusinessCardVO;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class BusinessCardService {

    private final BusinessCardMapper businessCardMapper;

    @Transactional(rollbackFor = Exception.class)
    public BusinessCardVO createCard(Long userId, CardRecognizeDTO dto) {
        BusinessCard card = new BusinessCard();
        BeanUtils.copyProperties(dto, card);
        card.setUserId(userId);
        card.setStatus(1);
        
        businessCardMapper.insert(card);
        log.info("创建名片成功，id: {}", card.getId());
        
        return convertToVO(card);
    }

    @Transactional(rollbackFor = Exception.class)
    public BusinessCardVO updateCard(Long userId, Long cardId, CardRecognizeDTO dto) {
        BusinessCard card = getCardById(userId, cardId);
        BeanUtils.copyProperties(dto, card);
        
        businessCardMapper.updateById(card);
        log.info("更新名片成功，id: {}", cardId);
        
        return convertToVO(card);
    }

    @Transactional(rollbackFor = Exception.class)
    public void deleteCard(Long userId, Long cardId) {
        BusinessCard card = getCardById(userId, cardId);
        businessCardMapper.deleteById(card.getId());
        log.info("删除名片成功，id: {}", cardId);
    }

    public BusinessCardVO getCardDetail(Long userId, Long cardId) {
        BusinessCard card = getCardById(userId, cardId);
        return convertToVO(card);
    }

    public Page<BusinessCardVO> listCards(Long userId, Integer page, Integer size, String keyword) {
        Page<BusinessCard> pageParam = new Page<>(page, size);
        LambdaQueryWrapper<BusinessCard> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(BusinessCard::getUserId, userId);
        
        if (keyword != null && !keyword.trim().isEmpty()) {
            wrapper.and(w -> w.like(BusinessCard::getName, keyword)
                    .or()
                    .like(BusinessCard::getCompany, keyword)
                    .or()
                    .like(BusinessCard::getPhone, keyword));
        }
        
        wrapper.orderByDesc(BusinessCard::getCreateTime);
        
        Page<BusinessCard> cardPage = businessCardMapper.selectPage(pageParam, wrapper);
        
        List<BusinessCardVO> voList = cardPage.getRecords().stream()
                .map(this::convertToVO)
                .collect(Collectors.toList());
        
        Page<BusinessCardVO> resultPage = new Page<>();
        BeanUtils.copyProperties(cardPage, resultPage);
        resultPage.setRecords(voList);
        
        return resultPage;
    }

    private BusinessCard getCardById(Long userId, Long cardId) {
        BusinessCard card = businessCardMapper.selectById(cardId);
        if (card == null || !card.getUserId().equals(userId)) {
            throw new BusinessException(ErrorCode.CARD_NOT_FOUND);
        }
        return card;
    }

    private BusinessCardVO convertToVO(BusinessCard card) {
        BusinessCardVO vo = new BusinessCardVO();
        BeanUtils.copyProperties(card, vo);
        return vo;
    }
}
