import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { CustomPage } from '../../types';
import { Plus, Edit, Trash2, Save, X, Eye, Code } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const ManageCustomPagesPage: React.FC = () => {
    const { settings, setSettings } = useSettings();
    const [pages, setPages] = useState<CustomPage[]>(settings.customPages || []);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState<Partial<CustomPage> | null>(null);

    const openModal = (page: Partial<CustomPage> | null = null) => {
        setCurrentPage(page ? { ...page } : { title: '', slug: '', content: '', status: 'draft' });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentPage(null);
    };

    const handleSave = () => {
        if (!currentPage || !currentPage.title || !currentPage.slug) {
            toast.error('العنوان والرابط المختصر حقول مطلوبة.');
            return;
        }

        let updatedPages;
        if (currentPage.id) {
            // Editing existing page
            updatedPages = pages.map(p => p.id === currentPage.id ? (currentPage as CustomPage) : p);
        } else {
            // Creating new page
            const newPage: CustomPage = {
                ...currentPage,
                id: Date.now().toString(),
                createdAt: new Date().toISOString(),
            } as CustomPage;
            updatedPages = [...pages, newPage];
        }

        setPages(updatedPages);
        setSettings({ ...settings, customPages: updatedPages });
        toast.success(`تم حفظ الصفحة "${currentPage.title}" بنجاح!`);
        closeModal();
    };
    
    const handleDelete = (id: string) => {
        const updatedPages = pages.filter(p => p.id !== id);
        setPages(updatedPages);
        setSettings({ ...settings, customPages: updatedPages });
        toast.success('تم حذف الصفحة بنجاح.');
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newSlug = e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
        setCurrentPage(prev => prev ? { ...prev, slug: newSlug } : null);
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-text"
                >
                    إدارة الصفحات
                </motion.h1>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-primary text-background font-bold py-2 px-4 rounded-lg hover:brightness-110"
                >
                    <Plus className="w-5 h-5" />
                    إنشاء صفحة جديدة
                </motion.button>
            </div>

            <div className="bg-background-light rounded-xl shadow-lg border border-border overflow-hidden">
                <table className="min-w-full divide-y divide-border">
                    <thead className="bg-border/20">
                        <tr>
                            <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase">العنوان</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase">الحالة</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="bg-background-light divide-y divide-border">
                        {pages.map(page => (
                            <tr key={page.id}>
                                <td className="px-6 py-4 text-sm font-medium text-text">{page.title}</td>
                                <td className="px-6 py-4 text-sm">
                                    <span className={`px-2 py-1 rounded-full text-xs ${page.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                        {page.status === 'published' ? 'منشورة' : 'مسودة'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm flex gap-4">
                                    <Link to={`/page/${page.slug}`} target="_blank" className="text-blue-400 hover:text-blue-300"><Eye /></Link>
                                    <button onClick={() => openModal(page)} className="text-primary hover:text-primary-light"><Edit /></button>
                                    <button onClick={() => handleDelete(page.id)} className="text-red-500 hover:text-red-400"><Trash2 /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && currentPage && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-background-light rounded-2xl shadow-2xl max-w-4xl w-full p-6 border border-border flex flex-col max-h-[90vh]"
                    >
                        <h3 className="text-xl font-bold text-text mb-4">{currentPage.id ? 'تعديل صفحة' : 'إنشاء صفحة جديدة'}</h3>
                        <div className="flex-grow overflow-y-auto pr-2 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-text-dim mb-1">عنوان الصفحة</label>
                                <input type="text" value={currentPage.title} onChange={e => setCurrentPage(p => p ? {...p, title: e.target.value} : null)} className="w-full bg-background border border-border rounded-lg p-2" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-dim mb-1">الرابط المختصر (Slug)</label>
                                <input type="text" value={currentPage.slug} onChange={handleSlugChange} className="w-full bg-background border border-border rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-dim mb-1">المحتوى (HTML)</label>
                                <textarea value={currentPage.content} onChange={e => setCurrentPage(p => p ? {...p, content: e.target.value} : null)} className="w-full bg-background border border-border rounded-lg p-2 h-64 font-mono text-sm" placeholder="<div>اكتب كود HTML هنا</div>"></textarea>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-dim mb-1">الحالة</label>
                                <select value={currentPage.status} onChange={e => setCurrentPage(p => p ? {...p, status: e.target.value as 'published' | 'draft'} : null)} className="w-full bg-background border border-border rounded-lg p-2">
                                    <option value="draft">مسودة</option>
                                    <option value="published">منشورة</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-3 pt-4 border-t border-border mt-4">
                            <button onClick={closeModal} className="py-2 px-4 border border-border text-text-dim rounded-lg hover:bg-border">إلغاء</button>
                            <button onClick={handleSave} className="py-2 px-6 bg-primary text-background font-bold rounded-lg hover:brightness-110 flex items-center gap-2">
                                <Save className="w-5 h-5" /> حفظ
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ManageCustomPagesPage;
