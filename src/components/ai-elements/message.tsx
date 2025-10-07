import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import type { UIMessage } from "ai";
import type { ComponentProps, HTMLAttributes } from "react";

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  from: UIMessage["role"];
};

export const Message = ({ className = '', from, ...props }: MessageProps) => {
  const isUser = from === "user";
  const messageClass = isUser ? "is-user" : "is-assistant";

  return (
    <div
      className={`chat-widget-message ${messageClass} ${className}`}
      {...props}
    />
  );
};

export type MessageContentProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "contained" | "flat";
};

export const MessageContent = ({
  children,
  className = '',
  variant = "contained",
  ...props
}: MessageContentProps) => {
  const variantClass = `chat-widget-message-content-${variant}`;

  return (
    <div
      className={`chat-widget-message-content ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export type MessageAvatarProps = ComponentProps<typeof Avatar> & {
  src: string;
  name?: string;
};

export const MessageAvatar = ({
  src,
  name,
  className = '',
  ...props
}: MessageAvatarProps) => (
  <Avatar className={className} {...props}>
    <AvatarImage alt="" src={src} />
    <AvatarFallback>{name?.slice(0, 2) || "ME"}</AvatarFallback>
  </Avatar>
);