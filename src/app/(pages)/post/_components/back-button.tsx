"use client";

import { Button } from "@/components/ui/button";
import { ArrowRightCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

const BackButton = () => {
  const router = useRouter();

  return (
    <Button 
      variant="outline" 
      size="sm"
      onClick={() => router.back()}
      className="gap-2 hover:bg-secondary"
    >
      <ArrowRightCircle className="size-4" />
      <span className="text-xs">العودة</span>
    </Button>
  );
};

export default BackButton;
