import {
    ExpandableChat,
    ExpandableChatBody,
    ExpandableChatFooter,
} from "@/components/ui/chat/expandable-chat";

// import { GlobeIcon, MicIcon } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { DefaultChatTransport } from "ai";
import { Conversation, ConversationContent, ConversationScrollButton } from "./ai-elements/conversation";
import { Message, MessageContent } from "./ai-elements/message";
import {
    PromptInput,
    PromptInputSubmit,
    PromptInputTextarea,
    PromptInputToolbar,
    type PromptInputMessage,
    // PromptInputActionAddAttachments,
    // PromptInputActionMenu,
    // PromptInputActionMenuContent,
    // PromptInputActionMenuTrigger,
    // PromptInputAttachment,
    // PromptInputAttachments,
    // PromptInputBody,
    // PromptInputButton,
    // PromptInputModelSelect,
    // PromptInputModelSelectContent,
    // PromptInputModelSelectItem,
    // PromptInputModelSelectTrigger,
    // PromptInputModelSelectValue,
    // PromptInputTools,
} from '@/components/ai-elements/prompt-input';
import { Response } from "./ai-elements/response";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "./ai-elements/reasoning";

export default function ChatSupport() {
    // const models = [
    //     { id: 'gpt-4o', name: 'GPT-4o' },
    //     { id: 'claude-opus-4-20250514', name: 'Claude 4 Opus' },
    //     { id: 'qwen/qwen3-30b-a3b:free', name: 'qwen3-30b-a3b:free' },
    // ];

    const [text, setText] = useState<string>('');
    // const [useWebSearch, setUseWebSearch] = useState<boolean>(false);
    // const [useMicrophone, setUseMicrophone] = useState<boolean>(false);
    // const [model, setModel] = useState<string>(models[0].id);
    // const [isGenerating, setIsGenerating] = useState(false);
    // const [isLoading, setIsLoading] = useState<boolean>(false);
    // const [model, setModel] = useState<string>(models[0].id);
    const {
        messages,
        status,
        sendMessage
    } = useChat({
        transport: new DefaultChatTransport({
            api: 'http://localhost:3000/ai-chat'
        })
    });
    const handleSubmit = (message: PromptInputMessage) => {
        const hasText = Boolean(message.text);
        const hasAttachments = Boolean(message.files?.length);

        if (!(hasText || hasAttachments)) {
            return;
        }

        sendMessage(
            {
                text: message.text || 'Sent with attachments',
                files: message.files
            },
            {
                body: {
                    // model: model,
                    webSearch: false,
                },
            },
        );
        setText('');
    };
    const messagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (messagesRef.current) {
            messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
        }
    }, [messages]);


    // const onSubmit = (message: PromptInputMessage) => {
    //     const hasText = Boolean(message.text);
    //     const hasAttachments = Boolean(message.files?.length);

    //     if (!(hasText || hasAttachments)) {
    //         return;
    //     }

    //     sendMessage(
    //         {
    //             text: message.text || 'Sent with attachments',
    //             files: message.files
    //         },
    //         {
    //             body: {
    //                 model: 'qwen/qwen3-30b-a3b:free',
    //                 webSearch: useWebSearch,
    //             },
    //         },
    //     );
    //     setText('');
    // };

    // const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    //     setText(e.target.value);
    // };



    // const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    //     if (e.key === "Enter" && !e.shiftKey) {
    //         e.preventDefault();
    //         if (isGenerating || isLoading || !text) return;
    //         setIsGenerating(true);
    //         onSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
    //     }
    // };

    return (
        <ExpandableChat size="md" position="bottom-right">
            {/* <ExpandableChatHeader className="bg-muted/60 flex-col text-center justify-center">
                <h1 className="text-xl font-semibold">Chat with our AI ✨</h1>
                <p>Ask any question for our AI to answer</p>
                <div className="flex gap-2 items-center pt-2">
                    <Button variant="secondary" onClick={() => setMessages([])}>
                        New Chat
                    </Button>
                    <Button variant="secondary">See FAQ</Button>
                </div>
            </ExpandableChatHeader> */}
            <ExpandableChatBody>
                <Conversation className="relative w-full" style={{ height: 'full' }}>
                    <ConversationContent>
                        {messages.length === 0
                            ? <div className="chat-widget-welcome-container">
                                <h1 className="chat-widget-welcome-heading">Welcome to Inspire IVF!</h1>
                                <p className="chat-widget-welcome-subtex">Ask us anything — our international team of maternity experts is here for you.</p>
                            </div>
                            : messages.map((message) => (
                                <Message from={message.role} key={message.id}>
                                    <MessageContent>
                                        {message.parts.map((part, i) => {
                                            switch (part.type) {
                                                case 'text':
                                                    return (
                                                        <Response key={`${message.id}-${i}`}>
                                                            {part.text}
                                                        </Response>
                                                    );
                                                case 'reasoning':
                                                    return (
                                                        <Reasoning
                                                            key={`${message.id}-${i}`}
                                                            className="w-full"
                                                            isStreaming={status === 'streaming' && i === message.parts.length - 1 && message.id === messages.at(-1)?.id}
                                                        >
                                                            <ReasoningTrigger />
                                                            <ReasoningContent>{part.text}</ReasoningContent>
                                                        </Reasoning>
                                                    );
                                            }
                                        })}
                                    </MessageContent>
                                </Message>

                            ))}
                    </ConversationContent>
                    <ConversationScrollButton />
                </Conversation>
            </ExpandableChatBody>
            <ExpandableChatFooter className="bg-muted/25">
                <PromptInput onSubmit={handleSubmit} className="mt-4" globalDrop multiple>
                    <PromptInputToolbar>
                        {/* <PromptInputAttachments>
                            {(attachment) => <PromptInputAttachment data={attachment} />}
                        </PromptInputAttachments> */}
                        <div style={{
                            position: 'relative',
                            width: '100%',
                        }}>

                            <PromptInputTextarea
                                onChange={(e) => setText(e.target.value)}
                                value={text}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        if (status === "streaming" || !text.trim()) return;

                                        handleSubmit({
                                            text: text,
                                            files: undefined
                                        })
                                    }
                                }}
                            />
                            <div className="chat-widget-prompt-submit-wrapper">
                                <PromptInputSubmit disabled={!text && !status} status={status} />
                            </div>
                        </div>
                    </PromptInputToolbar>
                    {/* <PromptInputToolbar>
                        <PromptInputTools>
                            <PromptInputActionMenu>
                                <PromptInputActionMenuTrigger />
                                <PromptInputActionMenuContent>
                                    <PromptInputActionAddAttachments />
                                </PromptInputActionMenuContent>
                            </PromptInputActionMenu>
                            <PromptInputButton
                                onClick={() => setUseMicrophone(!useMicrophone)}
                                variant={useMicrophone ? 'default' : 'ghost'}
                            >
                                <MicIcon size={16} />
                                <span className="sr-only">Microphone</span>
                            </PromptInputButton>
                            <PromptInputButton
                                onClick={() => setUseWebSearch(!useWebSearch)}
                                variant={useWebSearch ? 'default' : 'ghost'}
                            >
                                <GlobeIcon size={16} />
                                <span>Search</span>
                            </PromptInputButton>
                            <PromptInputModelSelect
                                onValueChange={(value) => {
                                    setModel(value);
                                }}
                                value={model}
                            >
                                <PromptInputModelSelectTrigger>
                                    <PromptInputModelSelectValue />
                                </PromptInputModelSelectTrigger>
                                <PromptInputModelSelectContent>
                                    {models.map((model) => (
                                        <PromptInputModelSelectItem key={model.id} value={model.id}>
                                            {model.name}
                                        </PromptInputModelSelectItem>
                                    ))}
                                </PromptInputModelSelectContent>
                            </PromptInputModelSelect>
                        </PromptInputTools>
                        <PromptInputSubmit disabled={!text && !status} status={status} />
                    </PromptInputToolbar> */}
                </PromptInput>
            </ExpandableChatFooter>
        </ExpandableChat>
    );
}