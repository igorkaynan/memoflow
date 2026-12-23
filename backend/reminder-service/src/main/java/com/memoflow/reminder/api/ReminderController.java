package com.memoflow.reminder.api;

import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/reminders")
public class ReminderController {
    private final Map<UUID, ReminderResponse> reminders = new ConcurrentHashMap<>();

    @GetMapping
    public Collection<ReminderResponse> list() {
        return reminders.values();
    }

    @PostMapping
    public ReminderResponse create(@RequestBody CreateReminderRequest request) {
        var reminder = new ReminderResponse(UUID.randomUUID(), request.noteId(),
                                             request.message(), request.remindAt(), Instant.now());
        reminders.put(reminder.id(), reminder);
        return reminder;
    }

    public record CreateReminderRequest(UUID noteId, String message, Instant remindAt) {}
    public record ReminderResponse(UUID id, UUID noteId, String message,
                                   Instant remindAt, Instant createdAt) {}
}
