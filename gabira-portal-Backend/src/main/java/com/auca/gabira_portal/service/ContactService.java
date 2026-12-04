package com.auca.gabira_portal.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.auca.gabira_portal.dto.ContactMessageRequest;
import com.auca.gabira_portal.exception.BadRequestException;
import com.auca.gabira_portal.model.ContactMessage;
import com.auca.gabira_portal.repository.ContactMessageRepository;

@Service
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Transactional
    public ContactMessage submitMessage(ContactMessageRequest request) {
        if (request == null || isBlank(request.getName()) || isBlank(request.getEmail())
                || isBlank(request.getSubject()) || isBlank(request.getMessage())) {
            throw new BadRequestException("Name, email, subject, and message are all required.");
        }

        ContactMessage msg = new ContactMessage();
        msg.setName(request.getName().trim());
        msg.setEmail(request.getEmail().trim());
        msg.setSubject(request.getSubject().trim());
        msg.setMessage(request.getMessage().trim());
        msg.setCreatedAt(LocalDateTime.now());

        return contactMessageRepository.save(msg);
    }

    @Transactional(readOnly = true)
    public List<ContactMessage> getAllMessages() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
