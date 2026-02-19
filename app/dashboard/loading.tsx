
export default function DashboardLoading() {
    return (
        <div className="space-y-6 animate-pulse">
            {/* Welcome Skeleton */}
            <div className="bg-gray-200 rounded-2xl p-6 h-40 w-full mb-6"></div>

            {/* Stats Skeleton */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 h-24 shadow-sm">
                        <div className="h-4 w-24 bg-gray-100 rounded mb-3"></div>
                        <div className="h-8 w-16 bg-gray-200 rounded"></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Projects Skeleton */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 h-64">
                    <div className="flex justify-between mb-6">
                        <div className="h-5 w-32 bg-gray-200 rounded"></div>
                        <div className="h-4 w-16 bg-gray-100 rounded"></div>
                    </div>
                    <div className="space-y-3">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-12 w-full bg-gray-50 rounded-lg"></div>
                        ))}
                    </div>
                </div>

                {/* My Tasks Skeleton */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 h-64">
                    <div className="flex justify-between mb-6">
                        <div className="h-5 w-24 bg-gray-200 rounded"></div>
                        <div className="h-4 w-16 bg-gray-100 rounded"></div>
                    </div>
                    <div className="space-y-3">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-12 w-full bg-gray-50 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
