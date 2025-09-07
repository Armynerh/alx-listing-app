import React from "react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Welcome to ALX Listing App</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card
          image="/assets/placeholder.jpg"
          title="Sample Property"
          description="This is a placeholder property description to test the Card component."
        />
      </div>

      <div className="mt-8">
        <Button
          label="Book Now"
          onClick={() => alert("Book Now clicked!")}
        />
      </div>
    </main>
  );
}
