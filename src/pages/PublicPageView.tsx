import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { Frown } from 'lucide-react';

const PublicPageView: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const { settings, isLoading } = useSettings();

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center bg-background">جاري التحميل...</div>;
    }

    const page = settings.customPages.find(p => p.slug === slug && p.status === 'published');

    if (!page) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background text-text text-center p-4">
                <Frown className="w-24 h-24 text-primary mb-4" />
                <h1 className="text-4xl font-bold mb-2">404 - الصفحة غير موجودة</h1>
                <p className="text-text-dim mb-6">عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.</p>
                <Link to="/" className="bg-primary text-background px-6 py-2 rounded-full font-bold hover:brightness-110">
                    العودة إلى الصفحة الرئيسية
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-background text-text min-h-screen">
            <header className="bg-background-light shadow-sm">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="flex items-center gap-3">
                            {settings.logo && <img src={settings.logo} alt="Logo" className="h-8 w-auto" />}
                            <h1 className="text-2xl font-bold text-primary">{settings.siteName}</h1>
                        </Link>
                    </div>
                </div>
            </header>
            <main className="max-w-5xl mx-auto p-8">
                <h1 className="text-4xl font-bold text-primary mb-8">{page.title}</h1>
                <div 
                    className="prose prose-invert prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: page.content }}
                />
            </main>
        </div>
    );
};

export default PublicPageView;
