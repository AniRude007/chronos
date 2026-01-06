import { useState, useEffect, useRef } from "react";
import { format } from "date-fns";
import { Save, Hash, Clock, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";
import { Entry } from "@/hooks/use-entries";

interface HourBlockProps {
  date: string;
  hour: number;
  initialData?: Entry;
  onSave: (content: string, tags: string[]) => void;
  isActive?: boolean;
}

export function HourBlock({ date, hour, initialData, onSave, isActive = false }: HourBlockProps) {
  const [isEditing, setIsEditing] = useState(isActive);
  const [content, setContent] = useState(initialData?.content || "");
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [currentTag, setCurrentTag] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [content, isEditing]);

  const handleSave = () => {
    if (content.trim()) {
      onSave(content, tags);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      handleSave();
    }
  };

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && currentTag.trim()) {
      e.preventDefault();
      if (!tags.includes(currentTag.trim())) {
        setTags([...tags, currentTag.trim()]);
      }
      setCurrentTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const formattedTime = `${hour.toString().padStart(2, '0')}:00`;
  const isFilled = !!initialData;

  return (
    <div className={cn(
      "border border-border p-4 transition-all duration-300 relative group",
      isEditing ? "bg-secondary/30 border-primary shadow-[0_0_15px_rgba(0,255,128,0.1)]" : "hover:border-primary/50",
      !isFilled && !isEditing ? "opacity-60 hover:opacity-100" : "opacity-100"
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "text-sm font-bold font-mono px-2 py-0.5 border",
            isFilled ? "bg-primary text-background border-primary" : "text-muted-foreground border-border"
          )}>
            {formattedTime}
          </div>
          {isFilled && (
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Recorded</span>
          )}
        </div>
        
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="text-xs text-primary hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest"
          >
            [Edit]
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Log your metacognition..."
            className="w-full bg-transparent border-0 text-foreground placeholder:text-muted-foreground focus:ring-0 p-0 font-mono resize-none min-h-[100px] leading-relaxed focus:outline-none"
            autoFocus
          />
          
          <div className="flex flex-col gap-2 pt-4 border-t border-border/50">
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map(tag => (
                <span key={tag} className="bg-primary/10 text-primary text-xs px-2 py-1 flex items-center gap-1 border border-primary/20">
                  #{tag}
                  <button onClick={() => removeTag(tag)} className="hover:text-destructive"><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-muted-foreground" />
              <input
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyDown={addTag}
                placeholder="Add tags (Press Enter)"
                className="bg-transparent border-none text-sm text-foreground placeholder:text-muted-foreground focus:ring-0 p-0 w-full focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm font-bold hover:bg-primary/90 transition-colors"
            >
              <Save className="w-4 h-4" />
              SAVE_LOG
            </button>
          </div>
        </div>
      ) : (
        <div onClick={() => setIsEditing(true)} className="cursor-pointer min-h-[60px]">
          {content ? (
            <div className="prose prose-invert prose-p:my-1 prose-headings:my-2 max-w-none text-sm text-foreground/90">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          ) : (
            <div className="text-muted-foreground/40 text-sm italic">
              Empty time slot. Click to initialize logging sequence...
            </div>
          )}
          
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {tags.map(tag => (
                <span key={tag} className="text-primary/70 text-xs">#{tag}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
