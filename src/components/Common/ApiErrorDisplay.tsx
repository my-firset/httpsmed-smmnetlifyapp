import React from 'react';
import { AlertTriangle, WifiOff } from 'lucide-react';
import { mockServices } from '../../data/mockData';
import { Service } from '../../types';

const ApiErrorDisplay: React.FC = () => {
    return (
        <div className="bg-red-900/20 border border-red-500/30 text-red-300 p-6 rounded-lg my-8 max-w-4xl mx-auto text-center">
            <div className="flex justify-center items-center gap-4 mb-4">
                <AlertTriangle className="w-10 h-10 text-red-400" />
                <h3 className="text-2xl font-bold text-white">فشل الاتصال بمزود الخدمات</h3>
            </div>
            <p className="text-red-300 mb-2">
                حدث خطأ أثناء محاولة جلب الخدمات من المزود الرئيسي. قد يكون هذا بسبب مشكلة في الاتصال أو قيود على الخادم.
            </p>
            <p className="font-bold text-white">
                لا تقلق! سيتم عرض الخدمات التجريبية الآن لتتمكن من استعراض الموقع.
            </p>
            <div className="mt-4 text-xs text-red-400/70">
                <p>ملاحظة فنية: فشل طلب API بسبب قيود CORS على الأرجح. في بيئة الإنتاج، يجب أن تتم هذه الطلبات من خلال خادم خلفي (Backend) لتجنب هذه المشكلة.</p>
            </div>
        </div>
    );
};

export default ApiErrorDisplay;
