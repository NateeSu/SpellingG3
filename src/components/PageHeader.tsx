interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  onBack?: () => void;
}

export function PageHeader({ eyebrow, title, description, onBack }: PageHeaderProps) {
  return (
    <div class="page-header">
      {onBack && (
        <button class="back-button" type="button" onClick={onBack} aria-label="ย้อนกลับ">
          ←
        </button>
      )}
      <div>
        {eyebrow && <p class="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
