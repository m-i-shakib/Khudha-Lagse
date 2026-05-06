package com.zosh.service;

public interface EmailService {
    void sendVerificationEmail(String toEmail, String code);
}