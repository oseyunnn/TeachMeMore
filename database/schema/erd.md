# TeachMeMore — Entity Relationship Diagram

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "1:1 profile"
    AUTH_USERS ||--o{ DECKS : "owns"
    DECKS ||--o{ FLASHCARDS : "contains"
    AUTH_USERS ||--o{ CARD_REVIEW_STATES : "schedules"
    FLASHCARDS ||--o{ CARD_REVIEW_STATES : "has state per user"
    AUTH_USERS ||--o{ REVIEW_SESSIONS : "studies"
    DECKS ||--o{ REVIEW_SESSIONS : "target deck"
    REVIEW_SESSIONS ||--o{ REVIEW_ATTEMPTS : "records"
    AUTH_USERS ||--o{ REVIEW_ATTEMPTS : "submits"
    FLASHCARDS ||--o{ REVIEW_ATTEMPTS : "evaluated on"
    AUTH_USERS ||--o{ MISTAKE_RECORDS : "tracks"
    FLASHCARDS ||--o{ MISTAKE_RECORDS : "missed card"

    PROFILES {
        uuid id PK
        text full_name
        text avatar_url
        timestamptz created_at
        timestamptz updated_at
    }

    DECKS {
        uuid id PK
        uuid user_id FK
        text title
        text description
        timestamptz created_at
        timestamptz updated_at
    }

    FLASHCARDS {
        uuid id PK
        uuid deck_id FK
        text question
        text answer
        text card_source
        timestamptz created_at
        timestamptz updated_at
    }

    CARD_REVIEW_STATES {
        uuid id PK
        uuid user_id FK
        uuid flashcard_id FK
        text learning_status
        integer interval_days
        numeric ease_factor
        integer repetitions
        timestamptz next_review_at
        timestamptz last_reviewed_at
        integer successful_reviews
        integer failed_reviews
        timestamptz updated_at
    }

    REVIEW_SESSIONS {
        uuid id PK
        uuid user_id FK
        uuid deck_id FK
        timestamptz started_at
        timestamptz completed_at
        integer total_cards
        integer correct_answers
        integer incorrect_answers
        text session_status
    }

    REVIEW_ATTEMPTS {
        uuid id PK
        uuid user_id FK
        uuid flashcard_id FK
        uuid session_id FK
        text submitted_answer
        text expected_answer
        boolean is_correct
        timestamptz reviewed_at
    }

    MISTAKE_RECORDS {
        uuid id PK
        uuid user_id FK
        uuid flashcard_id FK
        text last_submitted_answer
        text expected_answer
        integer occurrence_count
        timestamptz last_occurred_at
        timestamptz resolved_at
        timestamptz created_at
        timestamptz updated_at
    }
```
