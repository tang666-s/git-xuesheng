package com.shanzhu.dormitory.common;

import com.shanzhu.dormitory.entity.DormRoom;

/**
 * 人数统计
 *
 * @author: ShanZhu
 * @date: 2024-01-07
 */
public class CalPeopleNum {

    public static int calNum(DormRoom dormRoom) {
        int count = 0;

        if (dormRoom.getFirstBed() != null) {
            count++;
        }
        if (dormRoom.getSecondBed() != null) {
            count++;
        }
        if (dormRoom.getThirdBed() != null) {
            count++;
        }
        if (dormRoom.getFourthBed() != null) {
            count++;
        }
        return count;
    }
}
