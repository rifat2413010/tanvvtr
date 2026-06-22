import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import {
  LayoutDashboard,
  MessageSquare,
  Image,
  LogOut,
  Menu,
  Eye,
  Trash2,
  Plus,
  Check,
  BarChart3,
  Home,
  Upload,
  Video,
  ImageIcon,
  Edit2,
  X,
  Tag,
  Globe,
  Share2,
  FileText,
} from 'lucide-react';
import logo from '@/assets/logo.jpg';
import SiteContentEditor from '@/components/admin/SiteContentEditor';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  video_url: string | null;
  thumbnail_url: string | null;
  project_url: string | null;
  category: string | null;
  type: string | null;
  is_featured: boolean;
  display_order: number;
}

interface PortfolioCategory {
  id: string;
  name: string;
  display_order: number;
}

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon_name: string;
  display_order: number;
  is_active: boolean;
}

const Admin = () => {
  const { user, isAdmin, isLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Category form state
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<PortfolioCategory | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Social Link form state
  const [showSocialForm, setShowSocialForm] = useState(false);
  const [editingSocialLink, setEditingSocialLink] = useState<SocialLink | null>(null);
  const [newSocialLink, setNewSocialLink] = useState({
    platform: '',
    url: '',
    icon_name: 'Globe',
    is_active: true,
  });

  // Portfolio form state
  const [showPortfolioForm, setShowPortfolioForm] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [newPortfolio, setNewPortfolio] = useState({
    title: '',
    description: '',
    image_url: '',
    video_url: '',
    thumbnail_url: '',
    project_url: '',
    category: '',
    type: 'image' as 'image' | 'video' | 'website',
  });
  const [uploading, setUploading] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchData();
    }
  }, [isAdmin]);

  const fetchData = async () => {
    setLoadingData(true);
    
    const { data: contactsData } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (contactsData) setContacts(contactsData);

    const { data: portfolioData } = await supabase
      .from('portfolio_items')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (portfolioData) setPortfolioItems(portfolioData as PortfolioItem[]);

    const { data: categoriesData } = await supabase
      .from('portfolio_categories')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (categoriesData) setCategories(categoriesData as PortfolioCategory[]);

    const { data: socialData } = await supabase
      .from('social_links')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (socialData) setSocialLinks(socialData as SocialLink[]);
    
    setLoadingData(false);
  };

  const uploadFile = async (file: File, type: 'image' | 'video' | 'thumbnail'): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${type}s/${fileName}`;

    const { error } = await supabase.storage
      .from('portfolio-media')
      .upload(filePath, file);

    if (error) {
      toast({ title: 'Upload failed', description: error.message, variant: 'destructive' });
      return null;
    }

    const { data: urlData } = supabase.storage
      .from('portfolio-media')
      .getPublicUrl(filePath);

    return urlData.publicUrl;
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploading(true);
    const url = await uploadFile(file, 'image');
    if (url) {
      setNewPortfolio(prev => ({ ...prev, image_url: url }));
    }
    setUploading(false);
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploading(true);
    const url = await uploadFile(file, 'video');
    if (url) {
      setNewPortfolio(prev => ({ ...prev, video_url: url }));
    }
    setUploading(false);
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploading(true);
    const url = await uploadFile(file, 'thumbnail');
    if (url) {
      setNewPortfolio(prev => ({ ...prev, thumbnail_url: url }));
    }
    setUploading(false);
  };

  const markAsRead = async (id: string) => {
    const { error } = await supabase
      .from('contact_submissions')
      .update({ is_read: true })
      .eq('id', id);
    
    if (!error) {
      setContacts(contacts.map(c => c.id === id ? { ...c, is_read: true } : c));
    }
  };

  const deleteContact = async (id: string) => {
    const { error } = await supabase
      .from('contact_submissions')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setContacts(contacts.filter(c => c.id !== id));
      toast({ title: 'Contact deleted' });
    }
  };

  const resetForm = () => {
    setNewPortfolio({
      title: '',
      description: '',
      image_url: '',
      video_url: '',
      thumbnail_url: '',
      project_url: '',
      category: '',
      type: 'image',
    });
    setEditingItem(null);
    setShowPortfolioForm(false);
  };

  const startEditing = (item: PortfolioItem) => {
    setEditingItem(item);
    setNewPortfolio({
      title: item.title,
      description: item.description || '',
      image_url: item.image_url,
      video_url: item.video_url || '',
      thumbnail_url: item.thumbnail_url || '',
      project_url: item.project_url || '',
      category: item.category || '',
      type: (item.type as 'image' | 'video') || 'image',
    });
    setShowPortfolioForm(true);
  };

  const savePortfolioItem = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // For video type, use thumbnail as image_url if no image is set
    // For other types, use image_url directly
    let finalImageUrl = newPortfolio.image_url;
    if (newPortfolio.type === 'video' && !newPortfolio.image_url && newPortfolio.thumbnail_url) {
      finalImageUrl = newPortfolio.thumbnail_url;
    }
    
    // Validate required fields based on type
    if (newPortfolio.type === 'video' && !newPortfolio.video_url) {
      toast({ title: 'Error', description: 'Please upload a video file', variant: 'destructive' });
      return;
    }
    
    if (newPortfolio.type === 'video' && !newPortfolio.thumbnail_url) {
      toast({ title: 'Error', description: 'Please upload a thumbnail image', variant: 'destructive' });
      return;
    }
    
    if (newPortfolio.type !== 'video' && !newPortfolio.image_url) {
      toast({ title: 'Error', description: 'Please upload an image', variant: 'destructive' });
      return;
    }
    
    const itemData = {
      title: newPortfolio.title,
      description: newPortfolio.description || null,
      image_url: finalImageUrl,
      video_url: newPortfolio.video_url || null,
      thumbnail_url: newPortfolio.thumbnail_url || null,
      project_url: newPortfolio.project_url || null,
      category: newPortfolio.category || null,
      type: newPortfolio.type,
    };

    if (editingItem) {
      // Update existing item
      const { error } = await supabase
        .from('portfolio_items')
        .update(itemData)
        .eq('id', editingItem.id);
      
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Portfolio item updated!' });
        resetForm();
        fetchData();
      }
    } else {
      // Create new item
      const { error } = await supabase
        .from('portfolio_items')
        .insert({
          ...itemData,
          display_order: portfolioItems.length,
        });
      
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Portfolio item added!' });
        resetForm();
        fetchData();
      }
    }
  };

  const deletePortfolioItem = async (id: string) => {
    const { error } = await supabase
      .from('portfolio_items')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setPortfolioItems(portfolioItems.filter(p => p.id !== id));
      toast({ title: 'Portfolio item deleted' });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  // Category functions
  const resetCategoryForm = () => {
    setNewCategoryName('');
    setEditingCategory(null);
    setShowCategoryForm(false);
  };

  const startEditingCategory = (cat: PortfolioCategory) => {
    setEditingCategory(cat);
    setNewCategoryName(cat.name);
    setShowCategoryForm(true);
  };

  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCategory) {
      const { error } = await supabase
        .from('portfolio_categories')
        .update({ name: newCategoryName })
        .eq('id', editingCategory.id);
      
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Category updated!' });
        resetCategoryForm();
        fetchData();
      }
    } else {
      const { error } = await supabase
        .from('portfolio_categories')
        .insert({ name: newCategoryName, display_order: categories.length });
      
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Category added!' });
        resetCategoryForm();
        fetchData();
      }
    }
  };

  const deleteCategory = async (id: string) => {
    const { error } = await supabase
      .from('portfolio_categories')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setCategories(categories.filter(c => c.id !== id));
      toast({ title: 'Category deleted' });
    }
  };

  // Social Link functions
  const resetSocialForm = () => {
    setNewSocialLink({
      platform: '',
      url: '',
      icon_name: 'Globe',
      is_active: true,
    });
    setEditingSocialLink(null);
    setShowSocialForm(false);
  };

  const startEditingSocialLink = (link: SocialLink) => {
    setEditingSocialLink(link);
    setNewSocialLink({
      platform: link.platform,
      url: link.url,
      icon_name: link.icon_name,
      is_active: link.is_active,
    });
    setShowSocialForm(true);
  };

  const saveSocialLink = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSocialLink) {
      const { error } = await supabase
        .from('social_links')
        .update({
          platform: newSocialLink.platform,
          url: newSocialLink.url,
          icon_name: newSocialLink.icon_name,
          is_active: newSocialLink.is_active,
        })
        .eq('id', editingSocialLink.id);
      
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Social link updated!' });
        resetSocialForm();
        fetchData();
      }
    } else {
      const { error } = await supabase
        .from('social_links')
        .insert({
          platform: newSocialLink.platform,
          url: newSocialLink.url,
          icon_name: newSocialLink.icon_name,
          is_active: newSocialLink.is_active,
          display_order: socialLinks.length,
        });
      
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Social link added!' });
        resetSocialForm();
        fetchData();
      }
    }
  };

  const deleteSocialLink = async (id: string) => {
    const { error } = await supabase
      .from('social_links')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setSocialLinks(socialLinks.filter(s => s.id !== id));
      toast({ title: 'Social link deleted' });
    }
  };

  const toggleSocialLinkActive = async (link: SocialLink) => {
    const { error } = await supabase
      .from('social_links')
      .update({ is_active: !link.is_active })
      .eq('id', link.id);
    
    if (!error) {
      setSocialLinks(socialLinks.map(s => s.id === link.id ? { ...s, is_active: !s.is_active } : s));
      toast({ title: link.is_active ? 'Link hidden' : 'Link visible' });
    }
  };

  const iconOptions = [
    'Facebook', 'Instagram', 'Twitter', 'Linkedin', 'Youtube', 'Github', 
    'Dribbble', 'Behance', 'Tiktok', 'Pinterest', 'Telegram', 'WhatsApp', 'Globe'
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="glass rounded-2xl p-8 text-center max-w-md mx-4">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="text-muted-foreground mb-6">
            You don't have admin privileges. Contact the site owner to request access.
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 rounded-xl bg-primary text-primary-foreground font-medium"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const unreadCount = contacts.filter(c => !c.is_read).length;

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'content', icon: FileText, label: 'Site Content' },
    { id: 'messages', icon: MessageSquare, label: 'Messages', badge: unreadCount },
    { id: 'portfolio', icon: Image, label: 'Portfolio' },
    { id: 'categories', icon: Tag, label: 'Categories' },
    { id: 'social', icon: Share2, label: 'Social Links' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass-strong transform transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center gap-3 mb-8 p-3">
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover" />
            <span className="font-bold font-sora text-gradient">Admin Panel</span>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id
                    ? 'bg-primary/20 text-primary neon-glow-cyan'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>

          <div className="space-y-2 pt-4 border-t border-white/10">
            <a
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all duration-300"
            >
              <Home className="w-5 h-5" />
              <span>View Site</span>
            </a>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-300"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 glass-strong p-4 flex items-center justify-between">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-white/10"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold font-sora capitalize">
            {activeTab === 'social' ? 'Social Links' : activeTab}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
          </div>
        </header>

        <div className="p-6">
          {loadingData ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Dashboard */}
              {activeTab === 'dashboard' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid md:grid-cols-3 gap-6"
                >
                  <div className="glass rounded-2xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm">Messages</p>
                        <p className="text-2xl font-bold">{contacts.length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm">Unread</p>
                        <p className="text-2xl font-bold">{unreadCount}</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-neon-cyan/20 flex items-center justify-center">
                        <Image className="w-6 h-6 text-neon-cyan" />
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm">Portfolio Items</p>
                        <p className="text-2xl font-bold">{portfolioItems.length}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Site Content */}
              {activeTab === 'content' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <SiteContentEditor />
                </motion.div>
              )}

              {/* Messages */}
              {activeTab === 'messages' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {contacts.length === 0 ? (
                    <div className="glass rounded-2xl p-8 text-center">
                      <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">No messages yet</p>
                    </div>
                  ) : (
                    contacts.map((contact) => (
                      <div
                        key={contact.id}
                        className={`glass rounded-2xl p-6 ${!contact.is_read ? 'border border-primary/30' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{contact.name}</h3>
                              {!contact.is_read && (
                                <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">New</span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{contact.email}</p>
                            <p className="text-foreground">{contact.message}</p>
                            <p className="text-xs text-muted-foreground mt-3">
                              {new Date(contact.created_at).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            {!contact.is_read && (
                              <button
                                onClick={() => markAsRead(contact.id)}
                                className="p-2 rounded-lg hover:bg-primary/20 text-primary transition-colors"
                                title="Mark as read"
                              >
                                <Check className="w-5 h-5" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteContact(contact.id)}
                              className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}

              {/* Portfolio */}
              {activeTab === 'portfolio' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <button
                    onClick={() => {
                      resetForm();
                      setShowPortfolioForm(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    Add Portfolio Item
                  </button>

                  {showPortfolioForm && (
                    <form onSubmit={savePortfolioItem} className="glass rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">
                          {editingItem ? 'Edit Portfolio Item' : 'New Portfolio Item'}
                        </h3>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="p-2 rounded-lg hover:bg-white/10"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Type Selection */}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setNewPortfolio(prev => ({ ...prev, type: 'image' }))}
                          className={`flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl border transition-all ${
                            newPortfolio.type === 'image'
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-white/10 text-muted-foreground hover:border-white/20'
                          }`}
                        >
                          <ImageIcon className="w-5 h-5" />
                          Image
                        </button>
                        <button
                          type="button"
                          onClick={() => setNewPortfolio(prev => ({ ...prev, type: 'video' }))}
                          className={`flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl border transition-all ${
                            newPortfolio.type === 'video'
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-white/10 text-muted-foreground hover:border-white/20'
                          }`}
                        >
                          <Video className="w-5 h-5" />
                          Video
                        </button>
                        <button
                          type="button"
                          onClick={() => setNewPortfolio(prev => ({ ...prev, type: 'website' }))}
                          className={`flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl border transition-all ${
                            newPortfolio.type === 'website'
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-white/10 text-muted-foreground hover:border-white/20'
                          }`}
                        >
                          <Globe className="w-5 h-5" />
                          Website
                        </button>
                      </div>

                      <input
                        type="text"
                        value={newPortfolio.title}
                        onChange={(e) => setNewPortfolio({ ...newPortfolio, title: e.target.value })}
                        placeholder="Project Title"
                        required
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                      />

                      {/* Image/Thumbnail Upload */}
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">
                          {newPortfolio.type === 'video' ? 'Thumbnail Image' : newPortfolio.type === 'website' ? 'Website Screenshot' : 'Cover Image'}
                        </label>
                        <div className="flex gap-3">
                          <input
                            type="text"
                            value={newPortfolio.type === 'video' ? newPortfolio.thumbnail_url : newPortfolio.image_url}
                            onChange={(e) => setNewPortfolio(prev => 
                              newPortfolio.type === 'video' 
                                ? { ...prev, thumbnail_url: e.target.value }
                                : { ...prev, image_url: e.target.value }
                            )}
                            placeholder="Image URL or upload"
                            className="flex-1 px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                          />
                          <input
                            ref={newPortfolio.type === 'video' ? thumbnailInputRef : imageInputRef}
                            type="file"
                            accept="image/*"
                            onChange={newPortfolio.type === 'video' ? handleThumbnailUpload : handleImageUpload}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => (newPortfolio.type === 'video' ? thumbnailInputRef : imageInputRef).current?.click()}
                            disabled={uploading}
                            className="px-4 py-3 rounded-xl glass border border-white/10 hover:border-primary/50 transition-colors disabled:opacity-50"
                          >
                            <Upload className="w-5 h-5" />
                          </button>
                        </div>
                        {(newPortfolio.type === 'video' ? newPortfolio.thumbnail_url : newPortfolio.image_url) && (
                          <img 
                            src={newPortfolio.type === 'video' ? newPortfolio.thumbnail_url : newPortfolio.image_url} 
                            alt="Preview" 
                            className="w-32 h-20 object-cover rounded-lg"
                          />
                        )}
                      </div>

                      {/* Video Upload (only for video type) */}
                      {newPortfolio.type === 'video' && (
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">Video File</label>
                          <div className="flex gap-3">
                            <input
                              type="text"
                              value={newPortfolio.video_url}
                              onChange={(e) => setNewPortfolio({ ...newPortfolio, video_url: e.target.value })}
                              placeholder="Video URL or upload"
                              className="flex-1 px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                            />
                            <input
                              ref={videoInputRef}
                              type="file"
                              accept="video/*"
                              onChange={handleVideoUpload}
                              className="hidden"
                            />
                            <button
                              type="button"
                              onClick={() => videoInputRef.current?.click()}
                              disabled={uploading}
                              className="px-4 py-3 rounded-xl glass border border-white/10 hover:border-primary/50 transition-colors disabled:opacity-50"
                            >
                              <Upload className="w-5 h-5" />
                            </button>
                          </div>
                          {newPortfolio.video_url && (
                            <p className="text-xs text-green-400">✓ Video uploaded</p>
                          )}
                        </div>
                      )}

                      {/* For image type, we still need image_url */}
                      {newPortfolio.type === 'image' && (
                        <input type="hidden" value={newPortfolio.image_url} />
                      )}

                      {/* Website URL (required for website type) */}
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">
                          {newPortfolio.type === 'website' ? 'Live Website URL' : 'Project URL (optional)'}
                        </label>
                        <input
                          type="url"
                          value={newPortfolio.project_url}
                          onChange={(e) => setNewPortfolio({ ...newPortfolio, project_url: e.target.value })}
                          placeholder={newPortfolio.type === 'website' ? 'https://example.com' : 'Project URL (optional)'}
                          required={newPortfolio.type === 'website'}
                          className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">Category</label>
                        <select
                          value={newPortfolio.category}
                          onChange={(e) => setNewPortfolio({ ...newPortfolio, category: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                        >
                          <option value="" className="bg-background">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.name} className="bg-background">
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <textarea
                        value={newPortfolio.description}
                        onChange={(e) => setNewPortfolio({ ...newPortfolio, description: e.target.value })}
                        placeholder="Description"
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none resize-none"
                      />

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={uploading}
                          className="px-6 py-2 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50"
                        >
                          {uploading ? 'Uploading...' : editingItem ? 'Update' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-6 py-2 rounded-xl glass text-muted-foreground hover:text-foreground"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioItems.map((item) => (
                      <div key={item.id} className="glass rounded-2xl overflow-hidden">
                        <div className="relative">
                          <img
                            src={item.type === 'video' ? (item.thumbnail_url || item.image_url) : item.image_url}
                            alt={item.title}
                            className="w-full h-40 object-cover"
                          />
                          {item.type === 'video' && (
                            <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                              <Video className="w-4 h-4 text-primary" />
                              <span className="text-xs">Video</span>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold mb-1">{item.title}</h3>
                          {item.category && (
                            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                              {item.category}
                            </span>
                          )}
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              onClick={() => startEditing(item)}
                              className="flex items-center gap-1 text-primary text-sm hover:text-primary/80"
                            >
                              <Edit2 className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => deletePortfolioItem(item.id)}
                              className="flex items-center gap-1 text-red-400 text-sm hover:text-red-300"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Categories */}
              {activeTab === 'categories' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <button
                    onClick={() => {
                      resetCategoryForm();
                      setShowCategoryForm(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    Add Category
                  </button>

                  {showCategoryForm && (
                    <form onSubmit={saveCategory} className="glass rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">
                          {editingCategory ? 'Edit Category' : 'New Category'}
                        </h3>
                        <button
                          type="button"
                          onClick={resetCategoryForm}
                          className="p-2 rounded-lg hover:bg-white/10"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Category Name (e.g., Video Edit, Web Design)"
                        required
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                      />

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-xl bg-primary text-primary-foreground font-medium"
                        >
                          {editingCategory ? 'Update' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={resetCategoryForm}
                          className="px-6 py-2 rounded-xl glass text-muted-foreground hover:text-foreground"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categories.map((cat) => (
                      <div key={cat.id} className="glass rounded-2xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                            <Tag className="w-5 h-5 text-primary" />
                          </div>
                          <span className="font-medium">{cat.name}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEditingCategory(cat)}
                            className="p-2 rounded-lg hover:bg-primary/20 text-primary transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteCategory(cat.id)}
                            className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {categories.length === 0 && (
                    <div className="glass rounded-2xl p-8 text-center">
                      <Tag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">No categories yet. Add your first one!</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Social Links */}
              {activeTab === 'social' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <button
                    onClick={() => {
                      resetSocialForm();
                      setShowSocialForm(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    Add Social Link
                  </button>

                  {showSocialForm && (
                    <form onSubmit={saveSocialLink} className="glass rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">
                          {editingSocialLink ? 'Edit Social Link' : 'New Social Link'}
                        </h3>
                        <button
                          type="button"
                          onClick={resetSocialForm}
                          className="p-2 rounded-lg hover:bg-white/10"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">Platform Name</label>
                          <input
                            type="text"
                            value={newSocialLink.platform}
                            onChange={(e) => setNewSocialLink({ ...newSocialLink, platform: e.target.value })}
                            placeholder="e.g., Facebook, Instagram"
                            required
                            className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">Icon</label>
                          <select
                            value={newSocialLink.icon_name}
                            onChange={(e) => setNewSocialLink({ ...newSocialLink, icon_name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                          >
                            {iconOptions.map((icon) => (
                              <option key={icon} value={icon} className="bg-background">
                                {icon}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">Profile URL</label>
                        <input
                          type="url"
                          value={newSocialLink.url}
                          onChange={(e) => setNewSocialLink({ ...newSocialLink, url: e.target.value })}
                          placeholder="https://facebook.com/yourprofile"
                          required
                          className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={newSocialLink.is_active}
                            onChange={(e) => setNewSocialLink({ ...newSocialLink, is_active: e.target.checked })}
                            className="w-5 h-5 rounded border-white/10 bg-transparent text-primary focus:ring-primary"
                          />
                          <span className="text-sm">Show on website</span>
                        </label>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-xl bg-primary text-primary-foreground font-medium"
                        >
                          {editingSocialLink ? 'Update' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={resetSocialForm}
                          className="px-6 py-2 rounded-xl glass text-muted-foreground hover:text-foreground"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {socialLinks.map((link) => (
                      <div key={link.id} className={`glass rounded-2xl p-4 ${!link.is_active ? 'opacity-50' : ''}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                              <Share2 className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <span className="font-medium block">{link.platform}</span>
                              <span className="text-xs text-muted-foreground truncate max-w-[150px] block">
                                {link.url}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <button
                              onClick={() => toggleSocialLinkActive(link)}
                              className={`p-2 rounded-lg transition-colors ${
                                link.is_active 
                                  ? 'hover:bg-green-500/20 text-green-400' 
                                  : 'hover:bg-yellow-500/20 text-yellow-400'
                              }`}
                              title={link.is_active ? 'Hide link' : 'Show link'}
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => startEditingSocialLink(link)}
                              className="p-2 rounded-lg hover:bg-primary/20 text-primary transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteSocialLink(link.id)}
                              className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {socialLinks.length === 0 && (
                    <div className="glass rounded-2xl p-8 text-center">
                      <Share2 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">No social links yet. Add your first one!</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Analytics */}
              {activeTab === 'analytics' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-8 text-center"
                >
                  <BarChart3 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Analytics Coming Soon</h3>
                  <p className="text-muted-foreground">
                    Detailed visitor analytics and insights will be available here.
                  </p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;