import React, { useRef, useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import "@/widget.css"

export type ChatPosition = "bottom-right" | "bottom-left";
export type ChatSize = "sm" | "md" | "lg" | "xl" | "full";

interface ExpandableChatProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: ChatPosition;
  size?: ChatSize;
  icon?: React.ReactNode;
}

const ExpandableChat: React.FC<ExpandableChatProps> = ({
  className = '',
  position = "bottom-right",
  size = "md",
  icon,
  children,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const positionClass = `chat-widget-container-${position}`;
  const windowPositionClass = `chat-widget-window-${position}`;
  const windowSizeClass = `chat-widget-window-${size}`;
  const windowStateClass = isOpen ? 'chat-widget-window-open' : 'chat-widget-window-closed';

  return (
    <div
      className={`chat-widget-container ${positionClass} ${className}`}
      {...props}
    >
      <div
        ref={chatRef}
        className={`chat-widget-window ${windowPositionClass} ${windowSizeClass} ${windowStateClass}`}
      >
        {children}
        <Button
          className="chat-widget-close-mobile"
          onClick={toggleChat}
          variant="ghost"
          size="icon"
        >
          <X className="chat-widget-icon-sm" />
        </Button>
      </div>
      <ExpandableChatToggle
        icon={icon}
        isOpen={isOpen}
        toggleChat={toggleChat}
      />
    </div>
  );
};

ExpandableChat.displayName = "ExpandableChat";

const ExpandableChatHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  ...props
}) => (
  <div className={`chat-widget-header ${className}`} {...props} />
);

ExpandableChatHeader.displayName = "ExpandableChatHeader";

const ExpandableChatBody: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  ...props
}) => (
  <div className={`chat-widget-body ${className}`} {...props} />
);

ExpandableChatBody.displayName = "ExpandableChatBody";

const ExpandableChatFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  ...props
}) => (
  <div className={`chat-widget-footer ${className}`} {...props} />
);

ExpandableChatFooter.displayName = "ExpandableChatFooter";

interface ExpandableChatToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  isOpen: boolean;
  toggleChat: () => void;
}

const ExpandableChatToggle: React.FC<ExpandableChatToggleProps> = ({
  className = '',
  icon,
  isOpen,
  toggleChat,
  ...props
}) => (
  <button
    onClick={toggleChat}
    className={`chat-widget-toggle ${className}`}
    {...props}
  >
    {isOpen ? (
      <X className="chat-widget-icon-md" />
    ) : (
        icon || <MessageCircle className="chat-widget-icon-md" />
    )}
  </button>
);

ExpandableChatToggle.displayName = "ExpandableChatToggle";

export {
  ExpandableChat,
  ExpandableChatHeader,
  ExpandableChatBody,
  ExpandableChatFooter,
};