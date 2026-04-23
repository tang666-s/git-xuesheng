package com.shanzhu.dormitory.service;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.IService;
import com.shanzhu.dormitory.entity.Notice;

import java.util.List;

/**
 * 公告 业务服务层
 *
 * @author: ShanZhu
 * @date: 2024-01-07
 */
public interface NoticeService extends IService<Notice> {


    //新增通知
    int addNewNotice(Notice notice);

    //查询
    Page find(Integer pageNum, Integer pageSize, String search);

    //更新通知信息
    int updateNewNotice(Notice notice);

    //删除通知
    int deleteNotice(Integer id);

    // 首页通知展示
    List<?> homePageNotice();
}
