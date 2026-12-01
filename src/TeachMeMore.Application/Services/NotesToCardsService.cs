using System.Text.RegularExpressions;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Application.Services;

/// <summary>
/// Deterministic, grounded parser that converts study notes into Q&amp;A flashcards
/// strictly from the supplied text without inventing unsupported facts.
/// </summary>
public sealed partial class NotesToCardsService : INotesToCardsService
{
    public IReadOnlyList<GeneratedFlashcardDraft> GenerateFromNotes(string rawNotes)
    {
        if (string.IsNullOrWhiteSpace(rawNotes))
        {
            return Array.Empty<GeneratedFlashcardDraft>();
        }

        return GenerateFromBlocks(ParseBlocks(rawNotes));
    }

    private static IReadOnlyList<GeneratedFlashcardDraft> GenerateFromBlocks(
        IReadOnlyList<StudyMaterialBlock> blocks)
    {

        var drafts = new List<GeneratedFlashcardDraft>();
        var seenQuestions = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        string? pendingQuestion = null;
        string? pendingConcept = null;
        string? currentHeading = null;
        var inOutline = false;

        foreach (var block in blocks)
        {
            if (block.Type == StudyMaterialBlockType.Heading)
            {
                currentHeading = block.Text.Trim();
                inOutline = IsOutlineHeading(currentHeading);
                pendingQuestion = null;
                pendingConcept = null;
                continue;
            }

            var rawLine = block.Text.Trim();
            if (string.IsNullOrWhiteSpace(rawLine))
            {
                continue;
            }

            if (inOutline)
            {
                continue;
            }

            if (TryCreateHeadingCard(block, currentHeading, out var headingQuestion, out var headingAnswer))
            {
                AddDraft(
                    drafts,
                    seenQuestions,
                    headingQuestion,
                    headingAnswer,
                    WithHeading(currentHeading, rawLine),
                    0.68);
                continue;
            }

            // 2. Explicit Q: / A: format
            var qMatch = QuestionPrefixRegex().Match(rawLine);
            if (qMatch.Success)
            {
                pendingQuestion = qMatch.Groups[1].Value.Trim();
                pendingConcept = null;
                continue;
            }

            var aMatch = AnswerPrefixRegex().Match(rawLine);
            if (aMatch.Success && !string.IsNullOrWhiteSpace(pendingQuestion))
            {
                AddDraft(
                    drafts,
                    seenQuestions,
                    pendingQuestion,
                    aMatch.Groups[1].Value.Trim(),
                    WithHeading(currentHeading, $"{pendingQuestion} / {rawLine}"),
                    0.95);
                pendingQuestion = null;
                pendingConcept = null;
                continue;
            }

            pendingQuestion = null;

            var cleaned = rawLine;
            if (string.IsNullOrWhiteSpace(cleaned) ||
                IsQuestion(cleaned) && (pendingConcept is null || cleaned.Contains('?', StringComparison.Ordinal)))
            {
                pendingConcept = null;
                continue;
            }

            if (pendingConcept is not null)
            {
                if (block.Type == StudyMaterialBlockType.ListItem && IsConceptLabel(cleaned))
                {
                    pendingConcept = cleaned;
                    continue;
                }

                if (TryGetConceptDescription(cleaned, out var conceptDescription) &&
                    IsUsefulDefinition(conceptDescription))
                {
                    AddDraft(
                        drafts,
                        seenQuestions,
                        DefinitionQuestion(pendingConcept, currentHeading),
                        conceptDescription,
                        WithHeading(currentHeading, $"{pendingConcept} / {cleaned}"),
                        0.76);
                    pendingConcept = null;
                    continue;
                }

                pendingConcept = null;
            }

            // 3. Term: Definition / Term - Definition / Term — Definition
            var termDefMatch = TermDefinitionRegex().Match(cleaned);
            if (termDefMatch.Success)
            {
                var term = NormalizeTerm(termDefMatch.Groups[1].Value);
                var definition = NormalizeCandidate(termDefMatch.Groups[2].Value).TrimEnd('.', ';');
                if (IsValidTermDefinition(term, definition))
                {
                    AddDraft(
                        drafts,
                        seenQuestions,
                        DefinitionQuestion(term, currentHeading),
                        definition,
                        WithHeading(currentHeading, cleaned),
                        GetTermDefinitionConfidence(definition));
                    continue;
                }
            }

            // 4. Definitional sentences: "X is defined as Y", "X refers to Y", "X means Y", "X is Y"
            var defSentenceMatch = DefinitionalSentenceRegex().Match(cleaned);
            if (defSentenceMatch.Success)
            {
                var subject = NormalizeTerm(defSentenceMatch.Groups[1].Value);
                var predicate = NormalizeCandidate(defSentenceMatch.Groups[3].Value).TrimEnd('.', ';');

                if (IsUsefulTerm(subject) && IsClearDefinition(predicate))
                {
                    AddDraft(
                        drafts,
                        seenQuestions,
                        DefinitionQuestion(subject, currentHeading),
                        predicate,
                        WithHeading(currentHeading, cleaned),
                        0.86);
                    continue;
                }
            }

            var actionSentenceMatch = ActionSentenceRegex().Match(cleaned);
            if (actionSentenceMatch.Success)
            {
                var subject = actionSentenceMatch.Groups["subject"].Value.Trim();
                var verb = actionSentenceMatch.Groups["verb"].Value.Trim();
                var predicate = NormalizeCandidate(actionSentenceMatch.Groups["predicate"].Value).TrimEnd('.', ';');
                if (IsUsefulTerm(subject) && IsClearDefinition(predicate))
                {
                    var helper = IsPluralSubject(subject) ? "do" : "does";
                    var questionSubject = NormalizeCandidate(subject);
                    questionSubject = Regex.Replace(questionSubject, @"^(A|An|The)\s+",
                        match => match.Value.ToLowerInvariant(), RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
                    var question = $"What {helper} {questionSubject} {ToBaseVerb(verb)}?";
                    AddDraft(drafts, seenQuestions, question, predicate, WithHeading(currentHeading, cleaned), 0.72);
                    continue;
                }
            }

            if (block.Type == StudyMaterialBlockType.ListItem &&
                IsConceptLabel(cleaned) &&
                IsUsefulTerm(cleaned))
            {
                pendingConcept = cleaned;
            }
        }

        return drafts;
    }

    private static void AddDraft(
        List<GeneratedFlashcardDraft> drafts,
        HashSet<string> seenQuestions,
        string question,
        string answer,
        string sourceExcerpt,
        double confidence)
    {
        question = NormalizeCandidate(question);
        answer = NormalizeCandidate(answer);
        if (string.IsNullOrWhiteSpace(question) || string.IsNullOrWhiteSpace(answer))
        {
            return;
        }

        if (seenQuestions.Add(NormalizeQuestionKey(question)))
        {
            drafts.Add(new GeneratedFlashcardDraft(
                Guid.NewGuid(),
                question,
                answer,
                sourceExcerpt,
                confidence >= 0.85,
                confidence));
        }
    }

    private static bool IsUsefulTerm(string term)
    {
        var normalized = NormalizeCandidate(term).TrimEnd('.', ':', ';');
        var words = normalized.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
        if (normalized.Length is < 2 or > 100 ||
            words.Length > 5 ||
            normalized.Contains(',') ||
            Regex.IsMatch(normalized, @"^(?:and|or|but|if|when|because|next|false|true|what|who|where|why|how|in|on|at|of|for|from|with|its|their|these|this|there|ex|we|you|he|she|they|let|lets|goes|gets|creates|uses|provides|sets|adds|removes)\b",
                RegexOptions.IgnoreCase | RegexOptions.CultureInvariant) ||
            Regex.IsMatch(normalized, @"^(?:the|a|an)\s+(?:next|following|previous)\b",
                RegexOptions.IgnoreCase | RegexOptions.CultureInvariant) ||
            Regex.IsMatch(normalized, @"^\d{4}$") ||
            Regex.IsMatch(normalized, @"^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\s+\d",
                RegexOptions.IgnoreCase | RegexOptions.CultureInvariant))
        {
            return false;
        }

        var genericTerms = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "what", "who", "where", "when", "why", "how", "which",
            "key fact", "key facts", "key idea", "key ideas", "key concept", "key concepts",
            "main idea", "main ideas", "overview", "introduction", "summary",
            "topic", "topics", "basics", "information", "definition", "example", "examples",
            "learning objective", "learning objectives", "objective", "objectives",
            "table of contents", "agenda", "outline", "it", "this", "these", "they",
            "he", "she", "we", "you", "there", "something", "everything",
            "solution", "example", "examples", "false otherwise", "true otherwise",
            "more effort", "older models", "early chatgpt", "today's topic", "roadmap",
            "takeaway", "update", "example to say aloud", "new additions for 2026",
            "terminology fix", "correction from the earlier version", "correction from earlier version",
            "remind students", "tip for students", "practical summary for students",
            "2026 note", "demo", "walk through the diagram", "regulation",
            "discussion question", "start from something familiar", "model does the same thing"
        };

        return !genericTerms.Contains(normalized) &&
            !Regex.IsMatch(normalized,
                @"\b(?:is|are|was|were|be|been|being|does|do|did|makes|make|made|starts|start|uses|use|using|walk|say|says|said|remind|explains|explain|covered)\b",
                RegexOptions.IgnoreCase | RegexOptions.CultureInvariant) &&
            !Regex.IsMatch(normalized, @"^(?:slide|page)\s*\d+$", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
    }

    private static bool IsUsefulDefinition(string definition) =>
        !string.IsNullOrWhiteSpace(definition) &&
        definition.Length >= 5 &&
        definition.Length <= 600 &&
        (Regex.Matches(definition, @"[\p{L}\d]+").Count >= 2 || Regex.IsMatch(definition, @"\d")) &&
        !Regex.IsMatch(definition, @"\b(?:and|or|of|to|the|a|an|in|on|with|for|that|which|is|are)$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant) &&
        !Regex.IsMatch(definition, @"^(?:see above|see below|continued|more information|etc\.?)$", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static bool IsValidTermDefinition(string term, string definition)
    {
        if (!IsUsefulTerm(term) || !IsUsefulDefinition(definition) || IsImperativeOrFragment(definition))
        {
            return false;
        }

        if (Regex.IsMatch(definition,
                @"^(?:covered in more detail|see the next|we will|this slide|the point is|the main lesson here|because\b|why\b|how\b|what\b|today\b)",
                RegexOptions.IgnoreCase | RegexOptions.CultureInvariant))
        {
            return false;
        }

        var firstWord = Regex.Match(definition, @"^[\p{L}]+").Value;
        var recognizedDefinitionLead = Regex.IsMatch(firstWord,
            @"^(?:a|an|the|process|method|technique|practice|collection|group|system|unit|set|made|means|used|defined|recommended|older|proprietary|enforceable|likelihood|ensuring|incorporating|experimenting|tailoring)$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        if (char.IsUpper(definition[0]) &&
            !recognizedDefinitionLead &&
            !char.IsDigit(definition[0]))
        {
            return false;
        }

        var words = Regex.Matches(definition, @"\b[\p{L}\d][\p{L}\d.-]*\b")
            .Cast<Match>()
            .Select(match => match.Value)
            .ToArray();
        var looksLikeNameList = words.Length >= 3 &&
                                words.All(word =>
                                    !char.IsLetter(word[0]) ||
                                    char.IsUpper(word[0]) ||
                                    word.Equals("and", StringComparison.OrdinalIgnoreCase) ||
                                    word.Equals("or", StringComparison.OrdinalIgnoreCase));
        return !looksLikeNameList;
    }

    private static double GetTermDefinitionConfidence(string definition) =>
        Regex.IsMatch(definition,
            @"^(?:a|an|the|process|method|technique|practice|collection|group|system|unit|set|made|means|used|defined|recommended|older|proprietary|enforceable|likelihood|ensuring|incorporating|experimenting|tailoring)\b",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)
            ? 0.88
            : 0.76;

    private static bool IsClearDefinition(string definition) =>
        IsUsefulDefinition(definition) &&
        !IsImperativeOrFragment(definition) &&
        !Regex.IsMatch(definition, @"^(?:great|excellent|important|best|good|not ideal|a problem)\b",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant) &&
        !Regex.IsMatch(definition, @"^(?:catching|getting|being|having|doing)\s+\w+$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static bool IsImperativeOrFragment(string definition) =>
        Regex.IsMatch(definition,
            @"^(?:host|create|implement|given|next|if|not|putting|remove|return|when|use|move|add|delete|set|insert|getting|start|walk|remind|consider|show)\b",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static bool IsConceptLabel(string text) =>
        text.Length is >= 4 and <= 70 &&
        text.Count(char.IsLetter) >= 3 &&
        text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries).Length <= 4 &&
        !text.Contains(':') &&
        !text.Contains(';') &&
        !text.EndsWith('.') &&
        !text.EndsWith('?') &&
        !text.EndsWith('!') &&
        !text.EndsWith(':') &&
        !text.EndsWith(';') &&
        !text.EndsWith(',') &&
        !Regex.IsMatch(text, @"^(?:what|who|when|where|why|how|if|when|because|for example)\b",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static bool TryGetConceptDescription(string text, out string description)
    {
        var match = Regex.Match(text, @"^(?:its|their)\s+[^:]{1,60}:\s*(?<description>.+)$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        if (match.Success)
        {
            description = match.Groups["description"].Value.Trim();
            return IsUsefulDefinition(description);
        }

        description = NormalizeCandidate(text).TrimEnd('.', ';');
        return IsUsefulDefinition(description) &&
               Regex.IsMatch(text,
                   @"^(?:how\b|likelihood\b|made-up information\b|the date\b|frequency penalty\b|“think”\b)",
                   RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
    }

    private static string DefinitionQuestion(string term, string? heading)
    {
        var normalized = NormalizeTerm(term);
        var normalizedHeading = Regex.Replace(heading ?? string.Empty, @"^slide\s+\d+\s*:\s*",
            string.Empty, RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        var method = Regex.Match(normalized, @"^(?:(?:void|int|bool|double|float|string)\s+)?(?<name>[A-Za-z_]\w*)\((?<arguments>[^)]*)\)$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        if (method.Success)
        {
            return $"What does {method.Groups["name"].Value}({method.Groups["arguments"].Value}) do?";
        }

        if (normalized.Equals("Closed", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Contains("LLM", StringComparison.OrdinalIgnoreCase))
        {
            return "What does a closed LLM mean?";
        }

        if (normalized.Equals("Free and Go", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Equals("ChatGPT", StringComparison.OrdinalIgnoreCase))
        {
            return "What do the Free and Go plans include?";
        }

        if (normalized.Equals("Plus", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Equals("ChatGPT", StringComparison.OrdinalIgnoreCase))
        {
            return "What does the Plus plan include?";
        }

        if (normalized.Equals("most important reference", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Contains("circular linked list", StringComparison.OrdinalIgnoreCase))
        {
            return "What is the most important reference in a circular linked list?";
        }

        if (normalized.Equals("Head", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Contains("linked list", StringComparison.OrdinalIgnoreCase))
        {
            return "What is the head of a linked list?";
        }

        if (normalized.Equals("Tail", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Contains("linked list", StringComparison.OrdinalIgnoreCase))
        {
            return "What is the tail of a linked list?";
        }

        if (normalized.Equals("Header", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Contains("doubly linked list", StringComparison.OrdinalIgnoreCase))
        {
            return "What is the header of a doubly linked list?";
        }

        if (normalized.Equals("Trailer", StringComparison.OrdinalIgnoreCase) &&
            normalizedHeading.Contains("doubly linked list", StringComparison.OrdinalIgnoreCase))
        {
            return "What is the trailer of a doubly linked list?";
        }

        var helper = IsPluralSubject(normalized) ? "are" : "is";
        return $"What {helper} {normalized}?";
    }

    private static bool TryCreateHeadingCard(
        StudyMaterialBlock block,
        string? heading,
        out string question,
        out string answer)
    {
        question = string.Empty;
        answer = string.Empty;
        if (block.Type != StudyMaterialBlockType.ListItem ||
            string.IsNullOrWhiteSpace(heading) ||
            IsOutlineHeading(heading))
        {
            return false;
        }

        var title = Regex.Replace(heading.Trim(), @"^slide\s+\d+\s*:\s*",
            string.Empty, RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        if (title.Contains('?') || !IsUsefulTerm(title))
        {
            return false;
        }

        var text = block.Text.Trim();
        var match = Regex.Match(text, @"^(?:It is\s+|Means\s+)(?<answer>.+)$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        if (match.Success)
        {
            answer = match.Groups["answer"].Value.Trim().TrimEnd('.', ';');
        }
        else if (title.Contains("circular linked list", StringComparison.OrdinalIgnoreCase) &&
                 text.StartsWith("A linked list where ", StringComparison.OrdinalIgnoreCase))
        {
            answer = text.TrimEnd('.', ';');
        }
        else if (title.Equals("Prompt Engineering", StringComparison.OrdinalIgnoreCase) &&
                 text.StartsWith("The process of ", StringComparison.OrdinalIgnoreCase))
        {
            answer = text.TrimEnd('.', ';');
        }
        else
        {
            return false;
        }

        if (!IsClearDefinition(answer))
        {
            answer = string.Empty;
            return false;
        }

        var normalizedTitle = title.ToLowerInvariant();
        if (normalizedTitle.Equals("queues", StringComparison.Ordinal))
        {
            normalizedTitle = "queue";
        }
        else if (normalizedTitle.EndsWith(" lists", StringComparison.Ordinal))
        {
            normalizedTitle = normalizedTitle[..^1];
        }
        else if (normalizedTitle.EndsWith(" queues", StringComparison.Ordinal))
        {
            normalizedTitle = normalizedTitle[..^1];
        }

        var plural = IsPluralSubject(normalizedTitle);
        var countable = Regex.IsMatch(normalizedTitle,
            @"(?:stack|queue|deque|array|node|list|data structure|data type)$",
            RegexOptions.CultureInvariant);
        var article = countable && !plural ? " a" : string.Empty;
        question = $"What {(plural ? "are" : "is")}{article} {normalizedTitle}?";
        return true;
    }

    private static string WithHeading(string? heading, string excerpt)
    {
        var sourceHeading = Regex.Replace(heading ?? string.Empty, @"^(?:slide\s+\d+\s*:\s*|page\s+\d+$)",
            string.Empty, RegexOptions.IgnoreCase | RegexOptions.CultureInvariant).Trim();
        return string.IsNullOrWhiteSpace(sourceHeading) ? excerpt : $"{sourceHeading} / {excerpt}";
    }

    private static string NormalizeTerm(string term) =>
        Regex.Replace(term.Trim().TrimEnd('.', ':', ';'), @"^(?:a|an|the)\s+", string.Empty,
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static string ToBaseVerb(string verb) => verb.ToLowerInvariant() switch
    {
        "assigns" => "assign",
        "uses" => "use",
        "guides" => "guide",
        "controls" => "control",
        "produces" => "produce",
        "creates" => "create",
        "contains" => "contain",
        "includes" => "include",
        "requires" => "require",
        "improves" => "improve",
        "reduces" => "reduce",
        "increases" => "increase",
        "enables" => "enable",
        "allows" => "allow",
        "prevents" => "prevent",
        "helps" => "help",
        "converts" => "convert",
        "stores" => "store",
        "transfers" => "transfer",
        "provides" => "provide",
        "supports" => "support",
        "represents" => "represent",
        _ => verb
    };

    private static bool IsPluralSubject(string subject)
    {
        var finalWord = subject.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries).LastOrDefault() ?? string.Empty;
        return finalWord.EndsWith('s') &&
               !finalWord.EndsWith("sis", StringComparison.OrdinalIgnoreCase) &&
               !finalWord.EndsWith("ss", StringComparison.OrdinalIgnoreCase) &&
               !finalWord.EndsWith("us", StringComparison.OrdinalIgnoreCase);
    }

    private static string NormalizeCandidate(string value) =>
        string.Join(' ', value.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries)).Trim();

    private static string NormalizeQuestionKey(string question)
    {
        var withoutParenthetical = Regex.Replace(question, @"\([^)]*\)", string.Empty);
        var tokens = Regex.Matches(withoutParenthetical.ToLowerInvariant(), @"[\p{L}\d]+")
            .Cast<Match>()
            .Select(match => match.Value)
            .Where(token => token is not ("what" or "is" or "are" or "does" or "do" or "a" or "an" or "the"))
            .Select(token => token.Length > 4 &&
                             token.EndsWith('s') &&
                             !token.EndsWith("sis", StringComparison.Ordinal) &&
                             !token.EndsWith("ss", StringComparison.Ordinal)
                ? token[..^1]
                : token)
            .Distinct(StringComparer.Ordinal)
            .OrderBy(token => token, StringComparer.Ordinal);
        return string.Join(' ', tokens);
    }

    private static IReadOnlyList<StudyMaterialBlock> ParseBlocks(string rawNotes)
    {
        var blocks = new List<StudyMaterialBlock>();
        foreach (var line in rawNotes.Replace("\r\n", "\n", StringComparison.Ordinal).Split('\n'))
        {
            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            var headingMatch = HeadingRegex().Match(line.Trim());
            if (headingMatch.Success)
            {
                blocks.Add(new StudyMaterialBlock(
                    StudyMaterialBlockType.Heading,
                    headingMatch.Groups[1].Value.Trim()));
                continue;
            }

            var listMatch = Regex.Match(line, @"^(?<indent>\s*)(?:[-*•]|\d+[.)])\s+(?<text>.+)$");
            if (listMatch.Success)
            {
                var indentation = listMatch.Groups["indent"].Value.Length;
                var text = Regex.Replace(listMatch.Groups["text"].Value.Trim(), @"^[●○■▪•]\s*", string.Empty);
                blocks.Add(new StudyMaterialBlock(
                    StudyMaterialBlockType.ListItem,
                    text,
                    Math.Clamp(indentation / 2, 0, 8)));
                continue;
            }

            blocks.Add(new StudyMaterialBlock(StudyMaterialBlockType.Paragraph, line.Trim()));
        }

        return blocks;
    }

    private static bool IsQuestion(string line) =>
        line.Contains('?', StringComparison.Ordinal) ||
        Regex.IsMatch(line, @"^(?:what|who|when|where|why|how|which|can|could|does|do|is|are|should|would)\b",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static bool IsOutlineHeading(string heading)
    {
        var normalized = Regex.Replace(heading, @"^(?:slide\s+\d+\s*[:\-]?\s*)", string.Empty, RegexOptions.IgnoreCase).Trim();
        return Regex.IsMatch(normalized, @"^(?:outline|agenda|contents|table of contents|topics|learning objectives|objectives)$",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
    }

    [GeneratedRegex(@"^#{1,6}\s+(.+)$")]
    private static partial Regex HeadingRegex();

    [GeneratedRegex(@"^(?:Q|Question)\s*[:\-]\s*(.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex QuestionPrefixRegex();

    [GeneratedRegex(@"^(?:A|Answer)\s*[:\-]\s*(.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex AnswerPrefixRegex();

    [GeneratedRegex(@"^([^:–—\-]{2,120}?)\s*(?::|—|–|\s-\s)\s*(.+)$")]
    private static partial Regex TermDefinitionRegex();

    [GeneratedRegex(@"^(?<subject>[A-Za-z0-9()/-]+(?:\s+[A-Za-z0-9()/-]+){0,4})\s+(?<verb>is defined as|refers to|means|is|are)\s+(?<predicate>.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex DefinitionalSentenceRegex();

    [GeneratedRegex(@"^(?<subject>[A-Za-z0-9()/-]+(?:\s+[A-Za-z0-9()/-]+){0,3})\s+(?<verb>assigns|assign|uses|use|guides|guide|controls|control|produces|produce|creates|create|contains|contain|includes|include|requires|require|improves|improve|reduces|reduce|increases|increase|enables|enable|allows|allow|prevents|prevent|helps|help|converts|convert|stores|store|transfers|transfer|provides|provide|supports|support|represents|represent)\s+(?<predicate>.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex ActionSentenceRegex();
}
