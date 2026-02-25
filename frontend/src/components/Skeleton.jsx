import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className }) => {
    return (
        <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className={`bg-slate-200 rounded-xl ${className}`}
        />
    );
};

export const DashboardSkeleton = () => {
    return (
        <div className="space-y-8 animate-pulse">
            <Skeleton className="h-40 w-full rounded-[3rem]" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Skeleton className="h-[400px] lg:col-span-1 rounded-2xl" />
                <Skeleton className="h-[400px] lg:col-span-2 rounded-2xl" />
            </div>
        </div>
    );
};

export default Skeleton;
