import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
    Image, Save, CheckCircle, Settings, Palette, LayoutTemplate, 
    Globe, Type, Edit2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme, Theme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';

interface ThemeOption {
  id: Theme;
  name: string;
  colors: { bg: string; primary: string; text: string; };
}

const themeOptions: ThemeOption[] = [
  { id: 'obsidian-gold', name: 'الذهبي البركاني', colors: { bg: '#000000', primary: '#D4AF37', text: '#F1F5F9' } },
  { id: 'cosmic-purple', name: 'البنفسجي الكوني', colors: { bg: '#171717', primary: '#A855F7', text: '#F5F5F5' } },
  { id: 'emerald-night', name: 'الزمرد الليلي', colors: { bg: '#111827', primary: '#10B981', text: '#E5E7EB' } },
];

const SiteSettingsPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTheme } = useTheme();
  const { settings, setSettings } = useSettings();
  
  const [localSettings, setLocalSettings] = useState(settings);
  const [logoPreview, setLogoPreview] = useState<string | null>(settings.logo);
  const [activeSection, setActiveSection] = useState('design');

  useEffect(() => {
    setLocalSettings(settings);
    setLogoPreview(settings.logo);
  }, [settings]);

  const handleInputChange = (field: keyof typeof localSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleLandingContentChange = (field: keyof typeof localSettings.landingPageContent, value: string) => {
    setLocalSettings(prev => ({
      ...prev,
      landingPageContent: {
        ...prev.landingPageContent,
        [field]: value,
      }
    }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 500000) { // ~500KB limit
        toast.error("حجم الشعار كبير جداً. يرجى اختيار صورة أصغر.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
        setLocalSettings(prev => ({ ...prev, logo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    handleInputChange('activeTheme', newTheme);
  };

  const handleSave = () => {
    setSettings(localSettings);
    toast.success('تم حفظ الإعدادات بنجاح!');
  };

  const menuItems = [
      { id: 'general', label: 'الإعدادات العامة', icon: Settings },
      { id: 'design', label: 'تصميم الموقع', icon: Palette },
      { id: 'landing-pages', label: 'صفحات الهبوط', icon: LayoutTemplate },
      { id: 'integrations', label: 'النطاق', icon: Globe },
  ];

  return (
    <div className="p-8 flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-1/4">
            <h1 className="text-3xl font-bold text-text mb-8">{t('Site Settings')}</h1>
            <nav className="space-y-2">
                {menuItems.map(item => (
                    <button key={item.id} onClick={() => setActiveSection(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${activeSection === item.id ? 'bg-primary/20 text-primary' : 'text-text-dim hover:bg-border/30'}`}>
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
        </aside>

        <main className="w-full lg:w-3/4">
            <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-background-light p-8 rounded-2xl shadow-lg border border-border min-h-[70vh] flex flex-col"
            >
                <div className="flex-grow">
                {activeSection === 'general' && (
                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-6">الإعدادات العامة</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-text-dim mb-2">اسم الموقع</label>
                                <input type="text" value={localSettings.siteName} onChange={e => handleInputChange('siteName', e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-2" />
                            </div>
                        </div>
                    </div>
                )}
                {activeSection === 'design' && (
                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-6">{t('Appearance')}</h2>
                        <div className="space-y-8">
                             <div>
                                <label className="block text-sm font-medium text-text-dim mb-2">{t('Site Logo')}</label>
                                <div className="mt-2 flex items-center gap-4">
                                    <span className="inline-block h-16 w-16 rounded-lg overflow-hidden bg-border flex items-center justify-center">
                                    {logoPreview ? <img src={logoPreview} alt="Preview" className="h-full w-full object-contain" /> : <Image className="h-8 w-8 text-text-dim" />}
                                    </span>
                                    <input type="file" id="logo-upload" className="hidden" accept="image/png, image/jpeg, image/svg+xml" onChange={handleLogoChange} />
                                    <label htmlFor="logo-upload" className="cursor-pointer rounded-md border border-border bg-background px-4 py-2 text-sm font-semibold text-text-dim shadow-sm hover:bg-border">تغيير الشعار</label>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-text-dim mb-4">اختر ثيم الموقع</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {themeOptions.map(option => (
                                    <div key={option.id} onClick={() => handleThemeChange(option.id)} className="cursor-pointer relative">
                                        <div className={`w-full h-40 rounded-lg border-4 transition-all ${localSettings.activeTheme === option.id ? 'border-primary' : 'border-transparent'}`}>
                                            <div style={{ backgroundColor: option.colors.bg }} className="h-full w-full rounded-md p-4 flex flex-col justify-between">
                                                <div>
                                                    <div style={{ color: option.colors.text }} className="font-bold">{option.name}</div>
                                                    <div style={{ backgroundColor: option.colors.text, opacity: 0.2 }} className="h-2 w-12 rounded-full mt-2"></div>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div style={{ backgroundColor: option.colors.text, opacity: 0.2 }} className="h-6 w-10 rounded"></div>
                                                    <div style={{ backgroundColor: option.colors.primary }} className="h-8 w-16 rounded-md"></div>
                                                </div>
                                            </div>
                                        </div>
                                        {localSettings.activeTheme === option.id && (
                                            <div className="absolute top-2 right-2 bg-primary text-background rounded-full p-1">
                                                <CheckCircle className="w-5 h-5" />
                                            </div>
                                        )}
                                    </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {activeSection === 'landing-pages' && (
                     <div>
                        <h2 className="text-2xl font-bold text-primary mb-6">{t('Landing Pages')}</h2>
                        <p className="text-text-dim mb-6">اختر صفحة الهبوط التي تعرض للزوار، وقم بتعديل محتواها.</p>
                        <div className="space-y-4 mb-8">
                            {['default', 'template1', 'template2'].map(templateId => (
                                <div key={templateId} onClick={() => handleInputChange('activeLandingPage', templateId)} className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${localSettings.activeLandingPage === templateId ? 'border-primary bg-primary/10' : 'border-border hover:bg-border/50'}`}>
                                    <span className="font-semibold text-text">
                                        {templateId === 'default' ? 'كتالوج الخدمات الطويل' : templateId === 'template1' ? 'قالب الخدمات الديناميكي' : 'قالب العروض المركزة'}
                                    </span>
                                    {localSettings.activeLandingPage === templateId && <CheckCircle className="w-5 h-5 text-primary" />}
                                </div>
                            ))}
                        </div>
                        <div className="space-y-4 bg-background p-4 rounded-lg border border-border">
                            <h3 className="text-lg font-semibold text-text-dim flex items-center gap-2"><Edit2 className="w-5 h-5" /> تعديل محتوى صفحة الهبوط</h3>
                            <div>
                                <label className="block text-sm font-medium text-text-dim mb-2">العنوان الرئيسي</label>
                                <input type="text" value={localSettings.landingPageContent.headline} onChange={e => handleLandingContentChange('headline', e.target.value)} className="w-full bg-background-light border border-border rounded-lg px-4 py-2" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-dim mb-2">العنوان الفرعي</label>
                                <textarea value={localSettings.landingPageContent.subheadline} onChange={e => handleLandingContentChange('subheadline', e.target.value)} className="w-full bg-background-light border border-border rounded-lg px-4 py-2" rows={3}></textarea>
                            </div>
                        </div>
                    </div>
                )}
                {activeSection === 'integrations' && (
                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-6">النطاق</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-text-dim mb-2">النطاق (الدومين)</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                                    <input type="text" value={localSettings.domain} onChange={e => handleInputChange('domain', e.target.value)} placeholder="example.com" className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2" />
                                </div>
                                <p className="text-xs text-text-dim mt-1">هذا الإعداد للعرض فقط. لربط نطاق حقيقي، يجب تعديل إعدادات DNS لدى مزود الاستضافة.</p>
                            </div>
                        </div>
                    </div>
                )}
                </div>
                 <div className="mt-8 pt-6 border-t border-border">
                    <button onClick={handleSave} className="w-full flex items-center justify-center gap-2 bg-primary text-background font-bold py-3 rounded-lg hover:brightness-110 text-lg">
                        <Save className="w-6 h-6" />
                        {t('Save Changes')}
                    </button>
                </div>
            </motion.div>
        </main>
    </div>
  );
};

export default SiteSettingsPage;
