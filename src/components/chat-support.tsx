import {
    ExpandableChat,
    ExpandableChatBody,
    ExpandableChatFooter,
} from "@/components/ui/chat/expandable-chat";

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
} from '@/components/ai-elements/prompt-input';
import { Response } from "./ai-elements/response";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "./ai-elements/reasoning";

import { chatStorage } from "@/utils/chat-storage";

export default function ChatSupport() {

    const [text, setText] = useState<string>('');
    const [isGetMessagesComplete, setIsGetMessagesComplete] = useState(false);

    const {
        messages,
        status,
        sendMessage,
        setMessages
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

    // Get messages from LocalStorage
    useEffect(() => {
        const storedMessages = chatStorage.getMessages();
        if (storedMessages.length > 0) {
            setMessages(storedMessages)
        }

        setIsGetMessagesComplete(true)
    }, [setMessages])

    // Save messages to LocalStorage
    useEffect(() => {
        if (!isGetMessagesComplete) return;

        chatStorage.saveMessages(messages)
    }, [messages, isGetMessagesComplete])

    return (
        <ExpandableChat size="md" position="bottom-right">
            <ExpandableChatBody>
                <Conversation className="relative w-full" style={{ height: 'full' }}>
                    <ConversationContent>
                        {messages.length === 0
                            ? <div className="chat-widget-welcome-container">
                                <h1 className="chat-widget-welcome-heading">Welcome to Inspire IVF!</h1>
                                <p className="chat-widget-welcome-subtext">Ask us anything — our international team of maternity experts is here for you.</p>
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
                </PromptInput>
            </ExpandableChatFooter>
        </ExpandableChat>
    );
}