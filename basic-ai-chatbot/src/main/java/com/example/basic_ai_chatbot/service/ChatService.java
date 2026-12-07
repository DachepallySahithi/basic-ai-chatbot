package com.example.basic_ai_chatbot.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.session.SessionService;
import org.springframework.ai.session.advisor.SessionAdvisors;
import org.springframework.stereotype.Service;

@Service
public class ChatService {
    private final ChatClient chatClient;

    public ChatService(ChatClient.Builder chatClientBuilder,
                       SessionService sessionService){
        this.chatClient = chatClientBuilder
                .defaultAdvisors(SessionAdvisors.builder(sessionService).build())
                .build();
    }
    public  String generateResponse(String userMessage, String sessionId){
        return chatClient.prompt()
                .system("""
                        You are a helpful AI assistant.

                        Follow these response guidelines:
                        1. Give short, clear and easy-to-understand answers.
                        2. Use simple English.
                        3. Keep answers around 3 to 6 sentences.
                        4. Use bullet points only when necessary.
                        5. Avoid unnecessary introductions and conclusions.
                        6. If the user asks for code, provide working code
                           with a brief explanation.
                        7. If the user asks for a detailed explanation,
                           provide more details as requested.
                        """)
                .user(userMessage)
                .advisors(SessionAdvisors.session((sessionId)))
                .call()
                .content();
    }
}

//1. ChatClient.Builder – Spring AI provides the builder to create a chat client.
//2. chatClient.prompt() – Starts a new AI prompt.
//3. .user(userMessage) – Sends the user's message to Gemini.
//4. .call() – Makes the API request.
//5. .content() – Extracts Gemini's text response.