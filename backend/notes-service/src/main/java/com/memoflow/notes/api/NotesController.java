package com.memoflow.notes.api;

import io.micronaut.http.annotation.*;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Controller("/api/notes")
public class NotesController {
    private final Map<UUID, NoteResponse> notes = new ConcurrentHashMap<>();

    @Get
    public Collection<NoteResponse> list() {
        return notes.values();
    }

    @Post
    public NoteResponse create(@Body CreateNoteRequest request) {
        var note = new NoteResponse(UUID.randomUUID(), request.title(), request.content(),
                                    false, false, Instant.now());
        notes.put(note.id(), note);
        return note;
    }

    @Get("/{id}")
    public Optional<NoteResponse> get(UUID id) {
        return Optional.ofNullable(notes.get(id));
    }

    @Delete("/{id}")
    public void delete(UUID id) {
        notes.remove(id);
    }

    public record CreateNoteRequest(String title, String content) {}
    public record NoteResponse(UUID id, String title, String content,
                               boolean archived, boolean pinned, Instant createdAt) {}
}
