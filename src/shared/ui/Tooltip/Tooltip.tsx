import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useId,
  type ReactNode,
  type HTMLAttributes,
  type RefObject,
} from "react";
import { cn } from "@/shared/lib/cn";
import "./Tooltip.css";

type TooltipAlign = "left" | "right";

type TooltipContextValue = {
  open: boolean;
  setOpen: (next: boolean) => void;
  wrapperRef: RefObject<HTMLSpanElement | null>;
  bubbleRef: RefObject<HTMLSpanElement | null>;
  align: TooltipAlign;
  contentId: string;
  updateAlignment: () => void;
};

const TooltipContext = createContext<TooltipContextValue | null>(null);

const useTooltipContext = () => {
  const context = useContext(TooltipContext);
  if (!context) {
    throw new Error("Tooltip components must be used within Tooltip");
  }
  return context;
};

type TooltipProps = {
  children: ReactNode;
  className?: string;
};

export const Tooltip = ({ children, className }: TooltipProps) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const [align, setAlign] = useState<TooltipAlign>("left");
  const [open, setOpen] = useState(false);
  const contentId = useId();

  const updateAlignment = () => {
    if (!wrapperRef.current || !bubbleRef.current) return;
    const wrapperRect = wrapperRef.current.getBoundingClientRect();
    const bubbleWidth = bubbleRef.current.offsetWidth;
    const padding = 8;
    const viewportWidth = window.innerWidth;

    const leftLeft = wrapperRect.left;
    const leftRight = leftLeft + bubbleWidth;
    const rightRight = wrapperRect.right;
    const rightLeft = rightRight - bubbleWidth;

    const fitsLeft =
      leftLeft >= padding && leftRight <= viewportWidth - padding;
    const fitsRight =
      rightLeft >= padding && rightRight <= viewportWidth - padding;

    let nextAlign: TooltipAlign = "left";
    if (!fitsLeft && fitsRight) {
      nextAlign = "right";
    } else if (!fitsLeft && !fitsRight) {
      const overflowLeft =
        Math.max(padding - leftLeft, 0) +
        Math.max(leftRight - (viewportWidth - padding), 0);
      const overflowRight =
        Math.max(padding - rightLeft, 0) +
        Math.max(rightRight - (viewportWidth - padding), 0);
      nextAlign = overflowRight < overflowLeft ? "right" : "left";
    }

    setAlign(nextAlign);
  };

  useLayoutEffect(() => {
    if (!open) return;
    updateAlignment();
  }, [open]);

  useEffect(() => {
    const handleWindowChange = () => updateAlignment();
    addEventListener("resize", handleWindowChange);
    addEventListener("scroll", handleWindowChange, true);
    return () => {
      removeEventListener("resize", handleWindowChange);
      removeEventListener("scroll", handleWindowChange, true);
    };
  }, []);

  return (
    <TooltipContext.Provider
      value={{
        open,
        setOpen,
        wrapperRef,
        bubbleRef,
        align,
        contentId,
        updateAlignment,
      }}
    >
      <span
        className={cn(
          "tooltip",
          `tooltip--align-${align}`,
          open ? "tooltip--open" : null,
          className
        )}
        ref={wrapperRef}
      >
        {children}
      </span>
    </TooltipContext.Provider>
  );
};

type TooltipTriggerProps = {
  children: ReactNode;
  className?: string;
};

export const TooltipTrigger = ({ children, className }: TooltipTriggerProps) => {
  const { setOpen, contentId, updateAlignment } = useTooltipContext();

  const handleOpen = () => {
    setOpen(true);
    updateAlignment();
  };

  return (
    <span
      className={cn("tooltip__trigger", className)}
      onPointerEnter={handleOpen}
      onPointerLeave={() => setOpen(false)}
      onFocus={handleOpen}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      aria-describedby={contentId}
    >
      {children}
    </span>
  );
};

type TooltipContentProps = {
  children: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLSpanElement>;

export const TooltipContent = ({
  children,
  className,
  ...props
}: TooltipContentProps) => {
  const { bubbleRef, contentId } = useTooltipContext();

  return (
    <span
      className={cn("tooltip__bubble", className)}
      id={contentId}
      role="tooltip"
      ref={bubbleRef}
      {...props}
    >
      {children}
    </span>
  );
};
