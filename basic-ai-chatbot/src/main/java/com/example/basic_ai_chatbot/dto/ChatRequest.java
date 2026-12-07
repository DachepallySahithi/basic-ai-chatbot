package com.example.basic_ai_chatbot.dto;

import jakarta.validation.constraints.NotBlank;

//Receives users msg
public record ChatRequest (
        @NotBlank(message = "Message cannot be empty")  String message,
        @NotBlank(message = "Session ID cannot be empty") String sessionId
) {}

