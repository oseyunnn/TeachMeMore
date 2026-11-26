namespace TeachMeMore.Core.Enums;

public enum CardSource
{
    Manual,
    NotesGenerated,
    Imported
}

public enum LearningStatus
{
    New,
    Learning,
    Review,
    Mastered,
    Relearning
}

public enum ReviewSessionStatus
{
    InProgress,
    Completed,
    Abandoned
}
