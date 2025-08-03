"use client";
import {useState,useEffect} from 'react';
import React from 'react'
import AdminCard from '@/components/AdminCard';
import CountChart from '@/components/CountChart';
import Loader from "@/components/ui/Loader";

const Adminpage = () => {

   const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a fetch
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

   return (
    <div className="p-4 flex gap-4 flex-col md:flex-row">
      {loading ? (
        <div className="w-full flex justify-center items-center h-[400px]">
          <Loader />
        </div>
      ) : (
        <div className="w-full lg:w-2/3 flex flex-col gap-8">
          {/* ADMIN CARDS */}
          <div className="flex gap-4 justify-between flex-wrap">
            <AdminCard type="user" />
            <AdminCard type="active order" />
            <AdminCard type="request" />
            <AdminCard type="pending" />
          </div>

          {/* MIDDLE CHARTS */}
          <div className="flex gap-4 flex-col md:flex-row mt-4 lg:flex-row">
            {/* COUNT CHART */}
            <div className="w-full lg:w-1/3 h-[450px]">
              <CountChart />
            </div>
            {/* COUNT ORDERS */}
            <div className="w-full lg:w=2/3 "></div>
          </div>

          {/* RIGHT */}
          <div className="w-full lg:w-1/3">r</div>
        </div>
      )}
    </div>
  );
};


  export default Adminpage;
