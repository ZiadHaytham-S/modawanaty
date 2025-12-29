import { FC } from "react";

interface SectionTitleProps {
  title: string;
}

const SectionTitle: FC<SectionTitleProps> = ({ title }) => {
  return (
    <div className="flex items-center gap-3">
      <h2 className="font-bold text-2xl md:text-3xl text-foreground">
        {title}
      </h2>
      <div className="hidden md:block h-1 w-16 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
    </div>
  );
};

export default SectionTitle;
