package com.example.basic_ai_chatbot.controller;

import com.example.basic_ai_chatbot.dto.ChatRequest;
import com.example.basic_ai_chatbot.dto.ChatResponse;
import com.example.basic_ai_chatbot.service.ChatService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService){
        this.chatService = chatService;
    }
    @GetMapping("/hello")
    public String hello(){
        return "Hello, Welcome to my AI CHATBOt";
    }

    @PostMapping("/message")
    public ChatResponse sendMessage(@Valid @RequestBody ChatRequest request){
        String reply = chatService.generateResponse(request.message(), request.sessionId());

        return new ChatResponse(reply);
    }
}
