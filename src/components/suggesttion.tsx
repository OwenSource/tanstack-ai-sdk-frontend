
import { Suggestion, Suggestions } from '@/components/ai-elements/suggestion';

interface SuggestionListProps {
    onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
    'Can you explain how to play tennis?',
    'What is the weather in Tokyo?',
    'How do I make a really good fish taco?',
];

export const SuggestionList = ({ onSuggestionClick }: SuggestionListProps) => {
    return (
        <Suggestions>
            {suggestions.map((suggestion) => (
                <Suggestion
                    key={suggestion}
                    onClick={onSuggestionClick}
                    suggestion={suggestion}
                />
            ))}
        </Suggestions>
    );
};