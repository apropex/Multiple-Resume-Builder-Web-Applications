//

interface iProps {
  value: number;
  total: number;
  onChange: (value: string) => void;
  color?: string;
  bgColor?: string;
}

export default function RatingInput({
  value,
  total,
  onChange,
  color = "#9125E6",
  bgColor = "#E9D4FF",
}: iProps) {
  //

  // convert 0-100 to 0-5 scale
  const displayValue = Math.round((value / 100) * total);

  const handleClick = (index: number) => {
    const newValue = Math.round(((index + 1) / total) * 100);
    onChange(String(newValue));
  };

  return (
    <div className="flex gap-3 cursor-pointer">
      {[...Array(total)].map((_, index) => {
        const isActive = index < displayValue;

        return (
          <div
            key={index}
            onClick={() => handleClick(index)}
            className={"size-4 rounded transition-all"}
            style={{ backgroundColor: isActive ? color : bgColor }}
          />
        );
      })}
    </div>
  );
}
