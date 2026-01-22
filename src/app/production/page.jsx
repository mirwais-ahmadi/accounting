"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/provider/home/provider";

import ProductionDetailTable from "./components/costTable";
import InitiaProduct from "./components/initialProduct";
import ProductionProgress from "./components/productionProgress";

export default function Dashboard() {
  const { darkmode, dir, t ,setLang} = useLanguage();

  

  return (
    <div className={`flex  relative  ${dir}`}>
      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <main className="relative flex-1 overflow-y-auto">
          <div className="flex flex-col gap-3 p-2">
            <ProductionProgress />

            {/* Production Charts */}

            <InitiaProduct />

            {/* Tables */}

            <ProductionDetailTable />

        
          </div>
        </main>
      </div>
    </div>
  );
}
