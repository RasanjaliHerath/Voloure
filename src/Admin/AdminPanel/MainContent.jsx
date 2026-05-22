import React, { useState, useEffect } from "react";
import Food from "./Food";
import Offer from "./Offer";
import ChefEventmanager from "./ChefEventmanager";

export default function MainContent({ section, externalQuery }) {
  const [counts, setCounts] = useState({
    fastFood: 0,
    casualDining: 0,
    cafes: 0,
    offers: 0,
    chefs: 0,
  });

  // Fetch counts from backend on page load and when externalQuery changes
  // useEffect(() => {
  //   const fetchCounts = async () => {
  //     try {
  //       // Fetch food-related counts
  //       const foodResponse = await fetch("/api/foods.php", {
  //         method: "GET",
  //         headers: { "Content-Type": "application/json" },
  //         body: externalQuery ? JSON.stringify({ query: externalQuery }) : null,
  //       });
  //       const foodData = await foodResponse.json();

  //       // Fetch offers count
  //       const offersResponse = await fetch("/api/offers.php", {
  //         method: "GET",
  //         headers: { "Content-Type": "application/json" },
  //         body: externalQuery ? JSON.stringify({ query: externalQuery }) : null,
  //       });
  //       const offersData = await offersResponse.json();

  //       // Fetch chefs count (assuming a separate endpoint or static for now)
  //       const chefsResponse = await fetch("/api/chefs.php", {
  //         method: "GET",
  //         headers: { "Content-Type": "application/json" },
  //         body: externalQuery ? JSON.stringify({ query: externalQuery }) : null,
  //       });
  //       const chefsData = await chefsResponse.json();

  //       setCounts({
  //         fastFood: foodData.fastFood || 0,
  //         casualDining: foodData.casualDining || 0,
  //         cafes: foodData.cafes || 0,
  //         offers: offersData.offers || 0,
  //         chefs: chefsData.chefs || 0,
  //       });
  //     } catch (error) {
  //       console.error("Error fetching counts:", error);
  //     }
  //   };

  //   fetchCounts();
  // }, [externalQuery]);

  // Update counts dynamically from children
  const handleCounts = (key, value) => {
    setCounts((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <main className="flex-1 p-6">
      {/* Top cards */}
      {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card title="Fast Food" value={counts.fastFood} />
        <Card title="Casual Dining" value={counts.casualDining} />
        <Card title="Cafés & Bakeries" value={counts.cafes} />
        <Card title="Offers" value={counts.offers} />
      </div> */}



      {/* Section content */}
      <div>
        {section === "offers" ? (
          <Offer
            externalQuery={externalQuery}
            onCounts={(val) => handleCounts("offers", val)}
          />
        ) : section === "chefs" ? (
          <ChefEventmanager
            externalQuery={externalQuery}
            onCounts={(val) => handleCounts("chefs", val)}
          />
        ) : (
          <Food
            type={section}
            externalQuery={externalQuery}
            onCounts={(val, categoryKey) => handleCounts(categoryKey, val)}
          />
        )}
      </div>
    </main>
  );
}

// Card component for counts
function Card({ title, value }) {
  return (
    <div className="col-span-1 bg-white rounded-md p-4 shadow">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}