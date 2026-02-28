import React from "react";
import { Badge } from "@/components/ui/badge";

export default function Hobbies() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Hobbies</h2>
      <div className="flex flex-wrap gap-2">
        <Badge>Writing</Badge>
        <Badge>Reading books</Badge>
        <Badge>Traveling</Badge>
        <Badge>Photography</Badge>
        <Badge>Nature walks</Badge>
      </div>
    </div>
  );
}
