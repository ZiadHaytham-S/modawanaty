import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30 py-8 md:py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <p className="text-sm text-muted-foreground text-center md:text-right">
            جميع الحقوق محفوظة &copy; {currentYear}
          </p>
          <p className="text-xs text-muted-foreground text-center">
            صُنع بـ ❤️ من قبل 
            <a href="#" className="text-primary font-medium hover:opacity-80 transition-opacity">
              {" "}مدونتي
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
