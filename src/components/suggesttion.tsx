
import { Suggestion, Suggestions } from '@/components/ai-elements/suggestion';

interface SuggestionListProps {
    onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
    "ช่วยร่างอีเมลตอบลูกค้าแบบสุภาพและกระชับ",
    'ร่างสคริปต์พูดนำเสนอโปรเจกต์นี้ใน 3 นาที',
    'สภาพอากาศวันนี้ในกรุงเทพมหานคร',
    // 'How do I make a really good fish taco?',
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