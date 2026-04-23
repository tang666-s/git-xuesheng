package com.shanzhu.dormitory.common;

import java.util.UUID;

/**
 * uuid
 *
 * @author: ShanZhu
 * @date: 2024-01-07
 */
public class UID {
    public String produceUID() {
        return UUID.randomUUID().toString().replaceAll("-", "");
    }
}
