import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface WhatsAppCtaButtonProps
  extends VariantProps<typeof buttonVariants> {
  message: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  anchorProps?: Omit<ComponentProps<"a">, "href" | "children">;
}

export function WhatsAppCtaButton({
  message,
  children,
  className,
  variant = "whatsapp",
  size = "default",
  showIcon = true,
  anchorProps,
}: WhatsAppCtaButtonProps) {
  const href = buildWhatsAppLink({ message });

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      render={
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp com a Simone Piscinas"
          {...anchorProps}
        />
      }
    >
      {showIcon && <Icon name="MessageCircle" data-icon="inline-start" />}
      {children}
    </Button>
  );
}
