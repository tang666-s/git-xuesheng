package com.shanzhu.dormitory.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.File;

/**
 * 静态资源映射配置
 */
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    // 文件上传根目录（项目内 resources/files 目录）
    public static final String UPLOAD_PATH = System.getProperty("user.dir") + "/src/main/resources/files/";

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 确保目录存在
        File dir = new File(UPLOAD_PATH);
        if (!dir.exists()) {
            dir.mkdirs();
        }

        // 将 /upload/** 映射到本地文件目录
        // file: 协议表示本地文件系统
        registry.addResourceHandler("/upload/**")
                .addResourceLocations("file:" + UPLOAD_PATH + "/");
    }
}
