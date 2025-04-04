// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4 text-center">
            <div className="max-w-md w-full space-y-8">
                {/* Signal Wave Animation */}
                <div className="flex justify-center mb-8">
                    <svg width="200" height="120" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
                        <g className="waves">
                            <path d="M20,50 Q50,20 80,50 T140,50 T200,50"
                                fill="none"
                                stroke="#B3D4FF"
                                strokeWidth="4"
                                strokeLinecap="round">
                                <animate attributeName="d"
                                    values="M20,50 Q50,20 80,50 T140,50 T200,50;
                                M20,50 Q50,80 80,50 T140,50 T200,50;
                                M20,50 Q50,20 80,50 T140,50 T200,50"
                                    dur="4s"
                                    repeatCount="indefinite" />
                            </path>
                            <path d="M20,70 Q50,40 80,70 T140,70 T200,70"
                                fill="none"
                                stroke="#1A2E4A"
                                strokeWidth="4"
                                strokeLinecap="round">
                                <animate attributeName="d"
                                    values="M20,70 Q50,40 80,70 T140,70 T200,70;
                                M20,70 Q50,100 80,70 T140,70 T200,70;
                                M20,70 Q50,40 80,70 T140,70 T200,70"
                                    dur="4s"
                                    repeatCount="indefinite"
                                    begin="1s" />
                            </path>
                        </g>
                    </svg>
                </div>

                {/* Error Message */}
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                    <h1 className="text-6xl font-bold text-gray-800 mb-2">404</h1>
                    <h2 className="text-2xl font-semibold text-blue-600 mb-6">صفحه مورد نظر یافت نشد</h2>
                    <p className="text-gray-600 mb-8">متأسفانه صفحه ای که به دنبال آن هستید وجود ندارد یا به آدرس دیگری منتقل شده است.</p>

                    {/* Communication Device Illustration */}
                    <div className="flex justify-center mb-6">
                        <div className="w-20 h-40 bg-gradient-to-b from-gray-700 to-gray-900 rounded-lg relative">
                            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-10 h-2 bg-gray-600 rounded-full"></div>
                            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-14 h-6 bg-blue-200 rounded-sm flex items-center justify-center">
                                <div className="text-xs text-blue-800">NO SIGNAL</div>
                            </div>
                            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center">
                                <div className="w-8 h-2 bg-gray-600 rounded-full mb-1"></div>
                                <div className="w-8 h-2 bg-gray-600 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center rtl:space-x-reverse">
                        <Link href="/" className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            بازگشت به صفحه اصلی
                        </Link>
                        <Link href="/contact_us" className="px-6 py-2 bg-white text-blue-600 font-medium rounded-md border border-blue-200 hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            تماس با پشتیبانی
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}