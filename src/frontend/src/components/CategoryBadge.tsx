interface CategoryBadgeProps {
  category: string;
  color: string;
}

export default function CategoryBadge({ category, color }: CategoryBadgeProps) {
  return (
    <span
      className="category-badge"
      style={{
        color,
        background: `${color}20`,
        border: `1px solid ${color}40`,
      }}
    >
      {category}
    </span>
  );
}
