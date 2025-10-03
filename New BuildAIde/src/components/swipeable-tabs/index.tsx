import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRef, useState } from "react";

export function SwipeableTabs({
    categories,
}: {
    categories: { id: string; name: string }[];
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
}) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setStartX(e.pageX - (scrollRef.current?.offsetLeft ?? 0));
        setScrollLeft(scrollRef.current?.scrollLeft ?? 0);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !scrollRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 1; // scroll speed
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUp = () => setIsDragging(false);
    const handleMouseLeave = () => setIsDragging(false);

    return (
        <div
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            className="overflow-x-auto scrollbar-none select-none"
            style={{ WebkitOverflowScrolling: "touch", cursor: isDragging ? "grabbing" : "grab" }}
        >
            <TabsList className="flex w-max min-w-full space-x-2 px-2 py-1">
                {categories.map((category) => (
                    <TabsTrigger
                        key={category.id}
                        value={category.id}
                        className="text-xs px-3 py-1 whitespace-nowrap"
                    >
                        {category.name}
                    </TabsTrigger>
                ))}
            </TabsList>
        </div>
    );
}
